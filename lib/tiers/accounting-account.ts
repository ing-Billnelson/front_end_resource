import { ActorFinancialProfileControllerService } from "@/lib/generated"
import { ApiError } from "@/lib/generated/core/ApiError"
import { unwrap } from "@/lib/api-envelope"
import { ensureApiSession } from "@/lib/auth/ensure-session"
import { formatTierApiError } from "@/lib/tiers/backend-mapper"
import type { Tier, TierType } from "@/types/tiers"
import { CustomerManagementService } from "@/lib/services/CustomerManagementService"
import { SupplierManagementService } from "@/lib/services/SupplierManagementService"
import { SalesAgentManagementService } from "@/lib/services/SalesAgentManagementService"
import { ProspectManagementService } from "@/lib/services/ProspectManagementService"

const FINANCIAL_ROLE: Record<TierType, string> = {
    client: "CUSTOMER",
    fournisseur: "SUPPLIER",
    commercial: "SALES_AGENT",
    prospect: "PROSPECT",
}

const PREFIX_BY_ROLE: Record<string, string> = {
    CUSTOMER: "411",
    SUPPLIER: "401",
    SALES_AGENT: "421",
    PROSPECT: "469",
}

type TierLike = Pick<Tier, "id" | "type" | "name" | "code"> & {
    partyId?: string
    roles?: string[]
    accountingAccount?: string
}

function resolveFinancialRole(tier: TierLike): string {
    const fromRoles = tier.roles?.find((r) =>
        ["CUSTOMER", "SUPPLIER", "SALES_AGENT", "PROSPECT"].includes(r),
    )
    return fromRoles ?? FINANCIAL_ROLE[tier.type]
}

async function fetchTierDetails(tier: TierLike): Promise<Record<string, any>> {
    if (tier.type === "client") return CustomerManagementService.getCustomer(tier.id)
    if (tier.type === "fournisseur") return SupplierManagementService.getSupplier(tier.id)
    if (tier.type === "commercial") return SalesAgentManagementService.getAgent(tier.id)
    return ProspectManagementService.getProspect(tier.id)
}

async function listOrganizationTiers(type: TierType, organizationId: string): Promise<any[]> {
    if (type === "client") return CustomerManagementService.getAllCustomers(organizationId)
    if (type === "fournisseur") return SupplierManagementService.getAllSuppliers(organizationId)
    if (type === "commercial") return SalesAgentManagementService.getAllAgents(organizationId)
    return ProspectManagementService.getAllProspects(organizationId)
}

/** Mirrors backend suffix generation (ThirdPartyAccountingAccountAssignmentConsumer). */
function generateNextAccountNumber(role: string, existingAccounts: string[]): string {
    const prefix = PREFIX_BY_ROLE[role] ?? "471"
    const known = new Set(
        existingAccounts
            .map((a) => a?.trim())
            .filter((a): a is string => Boolean(a)),
    )

    let max = 99
    for (const account of known) {
        if (!account.startsWith(prefix)) continue
        const suffix = account.slice(prefix.length)
        if (/^\d+$/.test(suffix)) {
            max = Math.max(max, Number.parseInt(suffix, 10))
        }
    }

    let candidate = max + 1
    while (known.has(`${prefix}${candidate}`)) {
        candidate++
    }
    return `${prefix}${candidate}`
}

async function patchAccountingAccount(
    tier: TierLike,
    accountNumber: string,
): Promise<Record<string, any>> {
    if (tier.type === "client") {
        return CustomerManagementService.defineAccountingAccount3(tier.id, accountNumber)
    }
    if (tier.type === "fournisseur") {
        return SupplierManagementService.defineAccountingAccount(tier.id, accountNumber)
    }
    if (tier.type === "commercial") {
        return SalesAgentManagementService.defineAccountingAccount1(tier.id, accountNumber)
    }
    return ProspectManagementService.defineAccountingAccount2(tier.id, accountNumber)
}

/**
 * Assigns an OHADA accounting account via the backend (no manual number on the UI).
 * Primary path: POST /api/third-parties/actors/{partyId}/financial-profile
 * Fallback: compute next free suffix for the org, then PATCH accounting-account.
 */
function rethrowAuthError(error: unknown): never {
    if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
        throw new Error(formatTierApiError(error))
    }
    throw error
}

export async function autoAssignAccountingAccount(
    tier: TierLike,
    organizationId: string,
): Promise<{ accountingAccount: string; raw: Record<string, any> }> {
    const session = await ensureApiSession()
    if (!session) {
        throw new Error("Session expirée ou invalide. Reconnectez-vous.")
    }
    organizationId = session.organizationId ?? organizationId

    if (tier.accountingAccount) {
        return { accountingAccount: tier.accountingAccount, raw: tier as Record<string, any> }
    }

    const details = await fetchTierDetails(tier).catch((error) => {
        if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
            rethrowAuthError(error)
        }
        return {} as Record<string, any>
    })
    const partyId: string | undefined = details.partyId ?? tier.partyId
    const role = resolveFinancialRole({ ...tier, roles: details.roles ?? tier.roles })

    if (partyId) {
        try {
            const res = await ActorFinancialProfileControllerService.ensureFinancialProfile({
                actorId: partyId,
                requestBody: {
                    organizationId,
                    role,
                    referenceCode: tier.code ?? details.code ?? details.referenceCode,
                    displayName: tier.name ?? details.displayName ?? details.name,
                },
            })
            const updated = unwrap<Record<string, any>>(res)
            const account = updated.accountingAccount ?? updated.accountingAccountNumbers?.[0]
            if (account) {
                return { accountingAccount: account, raw: updated }
            }
        } catch (error) {
            if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
                rethrowAuthError(error)
            }
            // financial-profile unavailable — fallback below
        }
    }

    try {
        const orgTiers = await listOrganizationTiers(tier.type, organizationId)
        const existingAccounts = orgTiers.flatMap((t) => [
            t.accountingAccount,
            ...(Array.isArray(t.accountingAccountNumbers) ? t.accountingAccountNumbers : []),
        ])
        const generated = generateNextAccountNumber(role, existingAccounts)
        const patched = await patchAccountingAccount(tier, generated)
        const account = patched.accountingAccount ?? patched.accountingAccountNumbers?.[0] ?? generated
        return { accountingAccount: account, raw: patched }
    } catch (error) {
        rethrowAuthError(error)
    }
}

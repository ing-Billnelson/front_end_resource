import type { CompteBancaire, Tier, TierType } from "@/types/tiers"
import type { BankAccount } from "@/lib/models/BankAccount"
import { CustomerManagementService } from "@/lib/services/CustomerManagementService"
import { SupplierManagementService } from "@/lib/services/SupplierManagementService"
import { SalesAgentManagementService } from "@/lib/services/SalesAgentManagementService"
import { ProspectManagementService } from "@/lib/services/ProspectManagementService"

export type TierBankAccountService = {
    list: (id: string) => Promise<BankAccount[]>
    add: (id: string, data: BankAccount) => Promise<unknown>
    remove: (id: string, bankAccountId: string) => Promise<void>
    setPrimary: (id: string, bankAccountId: string) => Promise<void>
}

/**
 * Payload aligné sur `ThirdPartyBankAccountRequest` backend :
 * label, bankName, iban (obligatoires) + swiftBic, currency, primary.
 */
export function toBankAccountRequest(
    data: Partial<BankAccount> & { iban?: string },
    options?: { primary?: boolean },
): {
    label: string
    bankName: string
    iban: string
    swiftBic?: string
    currency: string
    primary: boolean
} {
    const bankName = (data.bankName || data.label || "Banque").trim()
    const label = (data.label || bankName || "Compte principal").trim()
    const iban = (data.iban || "").replace(/\s+/g, "")
    return {
        label,
        bankName,
        iban,
        swiftBic: data.swiftBic?.trim() ? data.swiftBic.trim().toUpperCase() : undefined,
        currency: (data.currency || "XAF").trim() || "XAF",
        primary: options?.primary ?? data.primary ?? false,
    }
}

/** Maps backend bank accounts to the UI `CompteBancaire` shape. */
export function mapBankAccountsToComptesBancaires(accounts: BankAccount[]): CompteBancaire[] {
    return (accounts ?? []).map((a) => ({
        id: a.id ?? crypto.randomUUID(),
        iban: a.iban ?? "",
        bic: a.swiftBic ?? "",
        banque: a.bankName ?? a.label ?? "",
    }))
}

/** Loads bank accounts for each tier (batched) for completude / stats views. */
export async function enrichTiersWithBankAccounts(tiers: Tier[]): Promise<Tier[]> {
    const CHUNK = 8
    const enriched = [...tiers]
    for (let i = 0; i < enriched.length; i += CHUNK) {
        const slice = enriched.slice(i, i + CHUNK)
        await Promise.all(
            slice.map(async (tier, offset) => {
                const service = getTierBankAccountService(tier.type)
                if (!service) return
                try {
                    const accounts = await service.list(tier.id)
                    enriched[i + offset] = {
                        ...tier,
                        comptesBancaires: mapBankAccountsToComptesBancaires(accounts),
                    }
                } catch {
                    /* keep tier without bank accounts */
                }
            }),
        )
    }
    return enriched
}

export function getTierBankAccountService(type: TierType): TierBankAccountService | null {
    switch (type) {
        case "client":
            return {
                list: (id) => CustomerManagementService.getBankAccounts2(id),
                add: (id, data) => CustomerManagementService.addBankAccount2(id, toBankAccountRequest(data)),
                remove: (id, baId) => CustomerManagementService.deleteBankAccount2(id, baId),
                setPrimary: (id, baId) => CustomerManagementService.setPrimaryBankAccount2(id, baId),
            }
        case "fournisseur":
            return {
                list: (id) => SupplierManagementService.getBankAccounts(id),
                add: (id, data) => SupplierManagementService.addBankAccount(id, toBankAccountRequest(data)),
                remove: (id, baId) => SupplierManagementService.deleteBankAccount(id, baId),
                setPrimary: (id, baId) => SupplierManagementService.setPrimaryBankAccount(id, baId),
            }
        case "commercial":
            return {
                list: (id) => SalesAgentManagementService.getBankAccounts1(id),
                add: (id, data) => SalesAgentManagementService.addBankAccount1(id, toBankAccountRequest(data)),
                remove: (id, baId) => SalesAgentManagementService.deleteBankAccount1(id, baId),
                setPrimary: (id, baId) => SalesAgentManagementService.setPrimaryBankAccount1(id, baId),
            }
        case "prospect":
            return {
                list: (id) => ProspectManagementService.getBankAccounts3(id),
                add: (id, data) => ProspectManagementService.addBankAccount3(id, toBankAccountRequest(data)),
                remove: (id, baId) => ProspectManagementService.deleteBankAccount3(id, baId),
                setPrimary: (id, baId) => ProspectManagementService.setPrimaryBankAccount3(id, baId),
            }
        default:
            return null
    }
}

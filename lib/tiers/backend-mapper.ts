import type { Tier, TierType } from "@/types/tiers"
import { extractStoredFileId, toBackendFileUri } from "@/lib/display/file-id"

const CODE_PREFIX: Record<TierType, string> = {
    client: "CLI",
    fournisseur: "SUP",
    commercial: "SAG",
    prospect: "PRO",
}

/** Backend role attached to each tier kind (UpdateThirdPartyRequest.roles is @NotEmpty). */
const ROLE_BY_TIER_TYPE: Record<TierType, string> = {
    client: "CUSTOMER",
    fournisseur: "SUPPLIER",
    commercial: "SALES_AGENT",
    prospect: "PROSPECT",
}

const LOGO_ID_PATTERN = /\/(?:api(?:\/proxy)?\/)?files\/([0-9a-f-]{36})/i

function extractLogoId(logoUri?: string): string | undefined {
    return extractStoredFileId(logoUri) ?? logoUri?.match(LOGO_ID_PATTERN)?.[1]
}

const OHADA_PREFIX: Record<TierType, string> = {
    client: "411",
    fournisseur: "401",
    commercial: "421",
    prospect: "469",
}

const POTENTIAL_SCORE: Record<string, number> = {
    LOW: 30,
    MEDIUM: 50,
    HIGH: 70,
    STRATEGIC: 90,
}

function mapCanonicalTierFields(tierData: Record<string, any>): Record<string, any> {
    const mapped: Record<string, any> = {}

    if (tierData.typeEntreprise) mapped.type = tierData.typeEntreprise
    if (tierData.formeJuridique) mapped.legalForm = tierData.formeJuridique
    if (tierData.shortName) mapped.acronym = tierData.shortName
    if (tierData.description) mapped.longName = tierData.description
    if (tierData.tradeRegistryNumber) mapped.tradeRegistrationNumber = tierData.tradeRegistryNumber
    if (tierData.nui) mapped.uniqueIdentificationNumber = tierData.nui
    if (tierData.taxNumber) mapped.taxNumber = tierData.taxNumber
    else if (tierData.vatNumber) mapped.taxNumber = tierData.vatNumber
    if (tierData.segment) mapped.segment = tierData.segment
    if (tierData.vatSubject != null) mapped.vatSubject = tierData.vatSubject
    if (tierData.creditLimit != null) mapped.authorizedCreditLimit = tierData.creditLimit
    if (tierData.paymentMode) mapped.authorizedPaymentMethods = [tierData.paymentMode]
    if (tierData.familleProspect) mapped.thirdPartyFamily = tierData.familleProspect
    if (tierData.acquisitionChannel) mapped.classification = tierData.acquisitionChannel
    else if (tierData.ohadaType) mapped.classification = tierData.ohadaType
    else if (tierData.source) mapped.classification = String(tierData.source)
    if (tierData.probability != null) mapped.qualificationScore = tierData.probability
    else if (tierData.potential && POTENTIAL_SCORE[tierData.potential] != null) {
        mapped.qualificationScore = POTENTIAL_SCORE[tierData.potential]
    }

    return mapped
}

function firstDefined<T>(...values: Array<T | null | undefined>): T | undefined {
    for (const value of values) {
        if (value !== undefined && value !== null && value !== "") return value
    }
    return undefined
}

/** Flatten nested salesAgentProfile (S4) onto commercial UI fields. */
function mapSalesAgentProfile(raw: Record<string, any>): Record<string, any> {
    const profile = raw.salesAgentProfile ?? {}
    const commissionRate = firstDefined(profile.commissionRate, raw.commissionRate, raw.commission)
    const contractStart = firstDefined(profile.contractStartDate, raw.contractStartDate)
    const contractEnd = firstDefined(profile.contractEndDate, raw.contractEndDate)
    return {
        agentType: firstDefined(profile.agentType, raw.agentType),
        matricule: firstDefined(profile.matricule, raw.matricule),
        coveredZones: firstDefined(profile.coveredZones, raw.coveredZones),
        specializations: firstDefined(profile.specializations, raw.specializations),
        commission: commissionRate != null ? Number(commissionRate) : undefined,
        commissionRate: commissionRate != null ? Number(commissionRate) : undefined,
        contractStartDate: contractStart ? new Date(contractStart) : undefined,
        contractEndDate: contractEnd ? new Date(contractEnd) : undefined,
        salesAgentProfile: Object.keys(profile).length > 0 ? profile : undefined,
    }
}

function buildSalesAgentProfilePayload(tierData: Record<string, any>): Record<string, any> | undefined {
    const nested = tierData.salesAgentProfile && typeof tierData.salesAgentProfile === "object"
        ? tierData.salesAgentProfile
        : {}
    const commissionRate = firstDefined(
        nested.commissionRate,
        tierData.commissionRate,
        tierData.commission,
    )
    const profile: Record<string, any> = {
        agentType: firstDefined(nested.agentType, tierData.agentType),
        matricule: firstDefined(nested.matricule, tierData.matricule),
        coveredZones: firstDefined(nested.coveredZones, tierData.coveredZones),
        specializations: firstDefined(nested.specializations, tierData.specializations),
        commissionRate: commissionRate != null ? Number(commissionRate) : undefined,
        contractStartDate: firstDefined(nested.contractStartDate, tierData.contractStartDate),
        contractEndDate: firstDefined(nested.contractEndDate, tierData.contractEndDate),
    }
    const cleaned = Object.fromEntries(
        Object.entries(profile).filter(([, v]) => v !== "" && v !== null && v !== undefined),
    )
    return Object.keys(cleaned).length > 0 ? cleaned : undefined
}

/** Maps a backend third-party DTO to the frontend Tier shape. */
export function mapBackendTierToFrontend(raw: Record<string, any>, type: TierType): Tier {
    const displayName = raw.displayName ?? raw.name ?? raw.referenceCode ?? ""
    const logoUri = raw.logoUri ?? raw.logoUrl
    const agentFields = type === "commercial" ? mapSalesAgentProfile(raw) : {}
    return {
        ...raw,
        ...agentFields,
        type,
        id: raw.id,
        name: displayName,
        code: raw.referenceCode ?? raw.code,
        partyId: raw.partyId,
        partyType: raw.partyType,
        roles: Array.isArray(raw.roles) ? raw.roles : undefined,
        prospect: raw.prospect ?? type === "prospect",
        logoUrl: logoUri,
        logoUri,
        logoId: raw.logoId ?? extractLogoId(logoUri),
        email: raw.email ?? "",
        phoneNumber: raw.phoneNumber ?? raw.phone ?? "",
        vatSubject: raw.vatSubject,
        website: raw.website ?? "",
        address: raw.address ?? "",
        postalCode: raw.postalCode ?? "",
        city: raw.city ?? "",
        active: raw.active ?? raw.enabled ?? true,
        accountingAccount: raw.accountingAccount,
        description: raw.longName ?? raw.description,
        shortName: raw.acronym ?? raw.shortName,
        formeJuridique: raw.legalForm ?? raw.formeJuridique,
        nui: raw.uniqueIdentificationNumber ?? raw.nui,
        isInternal: raw.isInternal ?? false,
        linkedMemberId: raw.linkedMemberId,
        createdAt: raw.createdAt ? new Date(raw.createdAt) : new Date(),
        updatedAt: raw.updatedAt ? new Date(raw.updatedAt) : new Date(),
    } as Tier
}

/** Builds the POST body expected by CreateCommercialThirdPartyRequest. */
export function buildCreateTierPayload(
    tierData: Record<string, any>,
    organizationId: string,
): Record<string, any> {
    const type = tierData.type as TierType
    const displayName = (tierData.name ?? tierData.displayName ?? "").trim()
    const referenceCode =
        tierData.referenceCode ??
        tierData.code ??
        `${CODE_PREFIX[type]}-${Date.now().toString(36).toUpperCase()}`

    const body: Record<string, any> = {
        organizationId,
        partyType: "ACTOR",
        partyId: tierData.partyId ?? crypto.randomUUID(),
        referenceCode,
        displayName,
        name: displayName,
        longName: tierData.description || displayName,
        prospect: type === "prospect",
        active: tierData.active !== false,
        ...mapCanonicalTierFields(tierData),
    }

    if (tierData.email) body.email = String(tierData.email).trim()
    if (tierData.phoneNumber) body.phoneNumber = String(tierData.phoneNumber).trim()

    const resolvedLogoUri = tierData.logoUri ?? tierData.logoUrl
    const backendLogoUri = toBackendFileUri(resolvedLogoUri)
    if (backendLogoUri) body.logoUri = backendLogoUri
    const logoId = tierData.logoId ?? extractLogoId(resolvedLogoUri)
    if (logoId) body.logoId = logoId

    if (type === "commercial") {
        const salesAgentProfile = buildSalesAgentProfilePayload(tierData)
        if (salesAgentProfile) body.salesAgentProfile = salesAgentProfile
    }

    return Object.fromEntries(
        Object.entries(body).filter(([, v]) => v !== "" && v !== null && v !== undefined),
    )
}

/** Maps frontend update fields to backend PATCH payload (UpdateThirdPartyRequest). */
export function buildUpdateTierPayload(
    existingTier: Record<string, any>,
    type: TierType,
    updates: Record<string, any>,
): Record<string, any> {
    const canonical = mapCanonicalTierFields(updates)
    const displayName = (updates.name ?? existingTier.name ?? existingTier.displayName ?? "").trim()
    const referenceCode = (
        updates.code ??
        existingTier.code ??
        existingTier.referenceCode ??
        ""
    ).trim() || `${CODE_PREFIX[type]}-${String(existingTier.id ?? "UNK").replace(/-/g, "").slice(0, 8).toUpperCase()}`

    const roles: string[] = Array.isArray(updates.roles)
        ? updates.roles
        : Array.isArray(existingTier.roles) && existingTier.roles.length > 0
          ? existingTier.roles
          : [ROLE_BY_TIER_TYPE[type]]

    const resolvedLogoUri = updates.logoUri ?? updates.logoUrl ?? existingTier.logoUri ?? existingTier.logoUrl
    const logoId = updates.logoId ?? extractLogoId(resolvedLogoUri) ?? existingTier.logoId

    const body: Record<string, any> = {
        // Required by backend (@NotBlank / @NotEmpty)
        code: referenceCode,
        name: displayName,
        roles,
        prospect: updates.prospect ?? existingTier.prospect ?? type === "prospect",
        enabled: updates.active ?? existingTier.active ?? existingTier.enabled ?? true,
        // Optional canonical fields
        ...canonical,
        accountingAccount: updates.accountingAccount ?? existingTier.accountingAccount,
        segment: canonical.segment ?? updates.segment ?? existingTier.segment,
        qualificationScore:
            canonical.qualificationScore ??
            updates.qualificationScore ??
            existingTier.qualificationScore,
        legalForm: canonical.legalForm ?? updates.formeJuridique ?? existingTier.legalForm,
        uniqueIdentificationNumber:
            canonical.uniqueIdentificationNumber ?? updates.nui ?? existingTier.uniqueIdentificationNumber,
        tradeRegistrationNumber:
            canonical.tradeRegistrationNumber ??
            updates.tradeRegistryNumber ??
            existingTier.tradeRegistrationNumber,
        acronym: canonical.acronym ?? updates.shortName ?? existingTier.acronym,
        longName: canonical.longName ?? updates.description ?? existingTier.longName,
        taxNumber: canonical.taxNumber ?? updates.taxNumber ?? updates.vatNumber ?? existingTier.taxNumber,
        thirdPartyFamily:
            canonical.thirdPartyFamily ?? updates.familleProspect ?? existingTier.thirdPartyFamily,
        classification:
            canonical.classification ??
            updates.acquisitionChannel ??
            updates.ohadaType ??
            existingTier.classification,
        authorizedCreditLimit:
            canonical.authorizedCreditLimit ?? updates.creditLimit ?? existingTier.authorizedCreditLimit,
        authorizedPaymentMethods:
            canonical.authorizedPaymentMethods ??
            (updates.paymentMode ? [updates.paymentMode] : undefined) ??
            existingTier.authorizedPaymentMethods,
    }

    if (updates.vatSubject !== undefined) {
        body.vatSubject = updates.vatSubject
    } else if (existingTier.vatSubject !== undefined) {
        body.vatSubject = existingTier.vatSubject
    }

    const email = updates.email ?? existingTier.email
    if (email !== undefined && email !== null) body.email = String(email).trim()
    const phoneNumber = updates.phoneNumber ?? existingTier.phoneNumber
    if (phoneNumber !== undefined && phoneNumber !== null) {
        body.phoneNumber = String(phoneNumber).trim()
    }

    if (resolvedLogoUri !== undefined) {
        const backendLogoUri = toBackendFileUri(resolvedLogoUri)
        if (backendLogoUri) body.logoUri = backendLogoUri
    }
    if (logoId) body.logoId = logoId

    if (type === "commercial") {
        const salesAgentProfile = buildSalesAgentProfilePayload({ ...existingTier, ...updates })
        if (salesAgentProfile) body.salesAgentProfile = salesAgentProfile
    }

    return Object.fromEntries(
        Object.entries(body).filter(
            ([, v]) => v !== "" && v !== null && v !== undefined,
        ),
    )
}

/** Suggests an OHADA account number (local — no external API). */
export function suggestAccountingAccount(type: TierType, tierId?: string): string {
    const prefix = OHADA_PREFIX[type]
    const suffix = (tierId ?? Date.now().toString()).replace(/-/g, "").slice(-4).toUpperCase()
    return `${prefix}${suffix}`
}

/** Merge backend PATCH response with form fields kept only in the UI / address book. */
export function mergeTierAfterUpdate(
    existing: Record<string, any>,
    updates: Record<string, any>,
    backend: Record<string, any>,
    type: TierType,
): Tier {
    const mapped = mapBackendTierToFrontend(backend, type) as Record<string, any>
    return {
        ...existing,
        ...mapped,
        ...updates,
        type,
        id: existing.id ?? mapped.id,
        name: mapped.name || updates.name || existing.name,
        code: mapped.code || updates.code || existing.code,
        logoUrl: updates.logoUrl ?? updates.logoUri ?? mapped.logoUrl,
        updatedAt: new Date(),
    } as Tier
}

/** Turns API errors into clear French messages for the user. */
export function formatTierApiError(error: unknown): string {
    if (error && typeof error === "object" && "status" in error) {
        const status = (error as { status?: number }).status
        if (status === 401) {
            return "Session expirée ou invalide. Reconnectez-vous."
        }
        if (status === 403) {
            return "Vous n'avez pas les droits pour modifier ce tiers."
        }
        if (status === 500 || status === 502 || status === 503) {
            return "Le service backend est indisponible ou en erreur. Réessayez plus tard."
        }
    }
    if (error && typeof error === "object" && "body" in error) {
        const body = (error as { body?: { message?: string; errorCode?: string } }).body
        const detail = body?.message || body?.errorCode
        if (detail && detail !== "Bad Request") {
            const fromDetail = formatTierApiError(new Error(detail))
            if (fromDetail !== detail) return fromDetail
            return detail
        }
    }
    const raw = error instanceof Error ? error.message : String(error ?? "")
    if (raw.includes("THIRD_PARTY_REFERENCE_DUPLICATE") || raw.includes("référence")) {
        return "Un tiers existe déjà avec ce code de référence. Choisissez un autre code."
    }
    if (
        raw.includes("THIRD_PARTY_INVALID_REQUEST") ||
        raw.includes("partyType") ||
        raw.includes("partyId") ||
        raw.includes("Bad Request") ||
        raw.includes("must not be blank") ||
        raw.includes("must not be empty")
    ) {
        return "Données invalides : le code, le nom et le rôle du tiers sont obligatoires."
    }
    if (raw.includes("logoId") || raw.includes("POST /api/files")) {
        return "Le logo sélectionné est introuvable. Téléversez-le à nouveau via le formulaire."
    }
    if (raw.includes("ORGANIZATION_SERVICE_NOT_SUBSCRIBED") || raw.includes("COMMERCIAL")) {
        return "Le module CRM / Tiers n'est pas activé pour cette organisation."
    }
    if (raw.includes("403") || raw.includes("Forbidden")) {
        return "Vous n'avez pas la permission de gérer les tiers."
    }
    return raw || "Une erreur est survenue lors de l'opération sur le tiers."
}

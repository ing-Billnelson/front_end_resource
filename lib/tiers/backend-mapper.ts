import type { Tier, TierType } from "@/types/tiers"

const CODE_PREFIX: Record<TierType, string> = {
    client: "CLI",
    fournisseur: "SUP",
    commercial: "SAG",
    prospect: "PRO",
}

const LOGO_ID_PATTERN = /\/api\/files\/([0-9a-f-]{36})/i

function extractLogoId(logoUri?: string): string | undefined {
    if (!logoUri) return undefined
    return logoUri.match(LOGO_ID_PATTERN)?.[1]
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

/** Maps a backend third-party DTO to the frontend Tier shape. */
export function mapBackendTierToFrontend(raw: Record<string, any>, type: TierType): Tier {
    const displayName = raw.displayName ?? raw.name ?? raw.referenceCode ?? ""
    const logoUri = raw.logoUri ?? raw.logoUrl
    return {
        ...raw,
        type,
        id: raw.id,
        name: displayName,
        code: raw.referenceCode ?? raw.code,
        logoUrl: logoUri,
        logoUri,
        email: raw.email ?? "",
        phoneNumber: raw.phoneNumber ?? raw.phone ?? "",
        address: raw.address ?? "",
        postalCode: raw.postalCode ?? "",
        city: raw.city ?? "",
        active: raw.active ?? raw.enabled ?? true,
        accountingAccount: raw.accountingAccount,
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

    const resolvedLogoUri = tierData.logoUri ?? tierData.logoUrl
    if (resolvedLogoUri) body.logoUri = resolvedLogoUri
    const logoId = tierData.logoId ?? extractLogoId(resolvedLogoUri)
    if (logoId) body.logoId = logoId

    return Object.fromEntries(
        Object.entries(body).filter(([, v]) => v !== "" && v !== null && v !== undefined),
    )
}

/** Maps frontend update fields to backend PATCH payload. */
export function buildUpdateTierPayload(updates: Record<string, any>): Record<string, any> {
    const {
        type: _t,
        comptesBancaires: _cb,
        logoUrl,
        name,
        isInternal: _ii,
        linkedMemberId: _lm,
        ...rest
    } = updates

    const body: Record<string, any> = {
        ...mapCanonicalTierFields(updates),
        ...rest,
    }

    if (name) {
        body.displayName = name
        body.name = name
    }
    if (logoUrl !== undefined) body.logoUri = logoUrl
    if (updates.logoUri !== undefined) body.logoUri = updates.logoUri

    const allowed = new Set([
        "referenceCode",
        "code",
        "displayName",
        "name",
        "roles",
        "accountingAccount",
        "segment",
        "qualificationScore",
        "active",
        "enabled",
        "prospect",
        "type",
        "legalForm",
        "uniqueIdentificationNumber",
        "tradeRegistrationNumber",
        "acronym",
        "longName",
        "logoUri",
        "logoId",
        "accountingAccountNumbers",
        "authorizedPaymentMethods",
        "authorizedCreditLimit",
        "maxDiscountRate",
        "vatSubject",
        "operationsBalance",
        "openingBalance",
        "payTermNumber",
        "payTermType",
        "thirdPartyFamily",
        "classification",
        "taxNumber",
    ])

    return Object.fromEntries(
        Object.entries(body).filter(
            ([key, v]) => allowed.has(key) && v !== "" && v !== null && v !== undefined,
        ),
    )
}

/** Suggests an OHADA account number (local — no external API). */
export function suggestAccountingAccount(type: TierType, tierId?: string): string {
    const prefix = OHADA_PREFIX[type]
    const suffix = (tierId ?? Date.now().toString()).replace(/-/g, "").slice(-4).toUpperCase()
    return `${prefix}${suffix}`
}

/** Turns API errors into clear French messages for the user. */
export function formatTierApiError(error: unknown): string {
    const raw = error instanceof Error ? error.message : String(error ?? "")
    if (raw.includes("THIRD_PARTY_REFERENCE_DUPLICATE") || raw.includes("référence")) {
        return "Un tiers existe déjà avec ce code de référence. Choisissez un autre code."
    }
    if (raw.includes("THIRD_PARTY_INVALID_REQUEST") || raw.includes("partyType") || raw.includes("partyId")) {
        return "Données invalides : vérifiez le code de référence et les champs obligatoires."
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

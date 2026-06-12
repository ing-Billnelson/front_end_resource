import type { LoginResponse } from "@/lib/generated/models/LoginResponse"

const FIELD_LABELS: Record<string, string> = {
    id: "Identifiant compte",
    tenantId: "Tenant",
    actorId: "Profil métier (actor)",
    username: "Identifiant de connexion",
    email: "Email",
    phoneNumber: "Téléphone",
    authProvider: "Fournisseur d'authentification",
    externalSubject: "Identifiant externe",
    status: "Statut du compte",
    plan: "Plan",
    onboardingStatus: "Statut onboarding",
    onboardingStep: "Étape onboarding",
    accountType: "Type de compte",
    businessType: "Type d'activité",
    onboardingPayload: "Données onboarding",
    emailVerified: "Email vérifié",
    emailVerifiedAt: "Email vérifié le",
    phoneVerified: "Téléphone vérifié",
    phoneVerifiedAt: "Téléphone vérifié le",
    mfaEnabled: "MFA activé",
    mfaChannel: "Canal MFA",
    accessToken: "Jeton d'accès",
    sessionToken: "Jeton de session",
    tokenType: "Type de jeton",
    expiresInSeconds: "Durée de validité (s)",
    authorities: "Rôles / permissions",
    organizations: "Organisations",
    sharedSession: "Session SSO partagée",
    _apiMessage: "Message serveur",
}

function maskToken(value: string): string {
    if (value.length <= 8) return "••••••••"
    return `${"•".repeat(12)}${value.slice(-6)}`
}

function formatValue(key: string, value: unknown): string {
    if (value === null || value === undefined || value === "") return "—"
    if (typeof value === "boolean") return value ? "Oui" : "Non"
    if (key === "accessToken" || key === "sessionToken" || key === "token") {
        return maskToken(String(value))
    }
    if (Array.isArray(value)) {
        if (value.length === 0) return "—"
        if (typeof value[0] === "string") return value.join(", ")
        return value
            .map((item) => {
                if (item && typeof item === "object") {
                    const org = item as Record<string, unknown>
                    return String(
                        org.displayName ??
                            org.longName ??
                            org.shortName ??
                            org.organizationCode ??
                            org.organizationId ??
                            JSON.stringify(item),
                    )
                }
                return String(item)
            })
            .join(" · ")
    }
    if (typeof value === "object") {
        return JSON.stringify(value, null, 0)
    }
    if (typeof value === "string" && key === "onboardingPayload") {
        try {
            const parsed = JSON.parse(value)
            return JSON.stringify(parsed, null, 0)
        } catch {
            return value
        }
    }
    if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
        try {
            return new Date(value).toLocaleString("fr-FR")
        } catch {
            return value
        }
    }
    return String(value)
}

export type SignUpDisplayEntry = { key: string; label: string; value: string }

/** Builds a flat list of all sign-up response fields for UI display. */
export function buildSignUpDisplayEntries(data: Record<string, any>): SignUpDisplayEntry[] {
    const entries: SignUpDisplayEntry[] = []
    const seen = new Set<string>()

    const push = (key: string, value: unknown) => {
        if (seen.has(key) || value === undefined) return
        seen.add(key)
        entries.push({
            key,
            label: FIELD_LABELS[key] ?? key,
            value: formatValue(key, value),
        })
    }

    const orderedKeys: (keyof LoginResponse | "_apiMessage")[] = [
        "_apiMessage",
        "id",
        "tenantId",
        "actorId",
        "username",
        "email",
        "phoneNumber",
        "accountType",
        "businessType",
        "status",
        "plan",
        "onboardingStatus",
        "onboardingStep",
        "emailVerified",
        "emailVerifiedAt",
        "phoneVerified",
        "phoneVerifiedAt",
        "mfaEnabled",
        "mfaChannel",
        "authProvider",
        "externalSubject",
        "authorities",
        "organizations",
        "tokenType",
        "expiresInSeconds",
        "accessToken",
        "sessionToken",
        "sharedSession",
        "onboardingPayload",
    ]

    for (const key of orderedKeys) {
        push(key, data[key])
    }

    for (const [key, value] of Object.entries(data)) {
        if (!seen.has(key) && value !== undefined && value !== null && value !== "") {
            push(key, value)
        }
    }

    return entries
}

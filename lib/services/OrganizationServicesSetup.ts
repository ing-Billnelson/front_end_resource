import { subscribeOrganizationService } from "@/lib/api"

/**
 * Ordre aligné sur {@code PlatformServiceCode} (dépendances inter-services respectées).
 * Permet de tester l'ensemble des modules depuis le frontend après création d'organisation.
 */
export const DEFAULT_PLATFORM_SERVICE_CODES = [
    "COMMERCIAL",
    "PRODUCT",
    "INVENTORY",
    "SALES",
    "BILLING",
    "ACCOUNTING",
    "BANKING",
    "TREASURY",
    "CASHIER",
    "RESOURCE",
    "HRM",
    "BLOCKCHAIN",
] as const

export type PlatformServiceCode = (typeof DEFAULT_PLATFORM_SERVICE_CODES)[number]

const DEFAULT_QUOTA = {
    requestQuotaLimit: 10000,
    requestQuotaWindowSeconds: 60,
} as const

/** Souscrit à tous les services métier testables (ignore les déjà actifs). */
export async function subscribeDefaultOrganizationServices(organizationId: string): Promise<string[]> {
    const activated: string[] = []
    for (const serviceCode of DEFAULT_PLATFORM_SERVICE_CODES) {
        try {
            await subscribeOrganizationService(organizationId, {
                serviceCode,
                ...DEFAULT_QUOTA,
            })
            activated.push(serviceCode)
        } catch {
            // Déjà souscrit ou dépendance gérée par le backend — on continue.
        }
    }
    return activated
}

import { clientAuthHeaders } from "@/lib/api-config"

export type PortalSession = {
    token: string
    tierId: string
    tierType: string
    tenantId: string | null
    organizationId: string | null
    name: string
}

const STORAGE_KEYS = {
    token: "portalToken",
    tierId: "portalTierId",
    tierType: "portalTierType",
    tenantId: "portalTenantId",
    organizationId: "portalOrganizationId",
    name: "portalName",
} as const

export function getPortalSession(): PortalSession | null {
    if (typeof window === "undefined") return null

    const token = localStorage.getItem(STORAGE_KEYS.token)
    const tierId = localStorage.getItem(STORAGE_KEYS.tierId)
    if (!token || !tierId) return null

    return {
        token,
        tierId,
        tierType: localStorage.getItem(STORAGE_KEYS.tierType) ?? "",
        tenantId: localStorage.getItem(STORAGE_KEYS.tenantId),
        organizationId: localStorage.getItem(STORAGE_KEYS.organizationId),
        name: localStorage.getItem(STORAGE_KEYS.name) ?? "",
    }
}

export function persistPortalSession(data: {
    token: string
    tierId: string
    tierType: string
    tenantId?: string | null
    organizationId?: string | null
    name?: string
}): void {
    localStorage.setItem(STORAGE_KEYS.token, data.token)
    localStorage.setItem(STORAGE_KEYS.tierId, data.tierId)
    localStorage.setItem(STORAGE_KEYS.tierType, data.tierType)
    if (data.tenantId) localStorage.setItem(STORAGE_KEYS.tenantId, data.tenantId)
    if (data.organizationId) localStorage.setItem(STORAGE_KEYS.organizationId, data.organizationId)
    if (data.name) localStorage.setItem(STORAGE_KEYS.name, data.name)
}

export function clearPortalSession(): void {
    for (const key of Object.values(STORAGE_KEYS)) {
        localStorage.removeItem(key)
    }
}

export function buildPortalHeaders(session: PortalSession): Record<string, string> {
    return {
        "Content-Type": "application/json",
        ...clientAuthHeaders(),
        Authorization: `Bearer ${session.token}`,
        ...(session.tenantId ? { "X-Tenant-Id": session.tenantId } : {}),
        ...(session.organizationId ? { "X-Organization-Id": session.organizationId } : {}),
    }
}

import { AuthService } from "@/lib/services/AuthService"
import { resolveOrganizationId } from "@/lib/auth/resolve-org"
import {
    getAuthToken,
    getStoredOrganizationId,
    getStoredTenantId,
    isAuthTokenExpired,
    resolveOrganizationFromJwt,
    resolveTenantFromJwt,
    useAuthStore,
    waitForAuthHydration,
} from "@/lib/stores/auth.store"

let prepareInflight: Promise<void> | null = null

/**
 * Ensures persisted auth is loaded and tenant/org context is ready before any
 * generated OpenAPI call (TOKEN + HEADERS resolvers).
 */
export async function prepareOpenApiAuth(): Promise<void> {
    if (prepareInflight) return prepareInflight

    prepareInflight = (async () => {
        await waitForAuthHydration()

        const token = getAuthToken()
        if (token && isAuthTokenExpired(token)) {
            useAuthStore.getState().logout()
            return
        }

        resolveTenantFromJwt()
        resolveOrganizationFromJwt()

        if (!useAuthStore.getState().tenantId && token) {
            await AuthService.bootstrapSession()
        }

        if (!useAuthStore.getState().organizationId && token) {
            await resolveOrganizationId()
        }
    })().finally(() => {
        prepareInflight = null
    })

    return prepareInflight
}

export type ApiSession = {
    token: string
    tenantId: string
    organizationId: string | null
}

/**
 * Waits for persisted auth, bootstraps tenantId, and returns session context
 * required for generated OpenAPI calls (Bearer + X-Tenant-Id).
 */
export async function ensureApiSession(): Promise<ApiSession | null> {
    await prepareOpenApiAuth()

    const token = getAuthToken()
    if (!token || isAuthTokenExpired(token)) {
        useAuthStore.getState().logout()
        return null
    }

    const tenantId = useAuthStore.getState().tenantId ?? getStoredTenantId()
    if (!tenantId) return null

    let organizationId = useAuthStore.getState().organizationId ?? getStoredOrganizationId()
    if (!organizationId) {
        organizationId = await resolveOrganizationId()
    }

    return {
        token,
        tenantId,
        organizationId,
    }
}

/** Builds headers for manual fetch calls (same as OpenAPI resolvers). */
export async function buildApiSessionHeaders(): Promise<Record<string, string>> {
    await prepareOpenApiAuth()
    const headers: Record<string, string> = {}
    const token = getAuthToken()
    if (token) headers.Authorization = `Bearer ${token}`
    const tenantId = useAuthStore.getState().tenantId ?? getStoredTenantId()
    if (tenantId) headers["X-Tenant-Id"] = tenantId
    const organizationId = useAuthStore.getState().organizationId ?? getStoredOrganizationId()
    if (organizationId) headers["X-Organization-Id"] = organizationId
    return headers
}

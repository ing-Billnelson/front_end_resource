import { AuthService } from "@/lib/services/AuthService"
import { OrganizationControllerService } from "@/lib/generated"
import { useAuthStore, getStoredOrganizationId, getStoredToken } from "@/lib/stores/auth.store"

/**
 * Decodes the JWT payload and returns organizationId if the backend embeds it
 * in the token claims. Zero network calls.
 */
function extractOrgFromJwt(token: string): string | null {
    try {
        const b64 = token.split('.')[1]
        if (!b64) return null
        const payload = JSON.parse(atob(b64.replace(/-/g, '+').replace(/_/g, '/')))
        return (
            payload?.organizationId ??
            payload?.org_id ??
            payload?.tenantId ??
            payload?.tenant_id ??
            null
        )
    } catch {
        return null
    }
}

// In-flight Promise shared by concurrent callers — only one network roundtrip.
let _inflight: Promise<string | null> | null = null

/**
 * Returns the active organisation ID using the cheapest available strategy:
 *
 *   1. localStorage cache  — zero cost (fast path, covers page reloads)
 *   2. JWT claim decode    — zero cost (no network)
 *   3. GET /users/me       — one call, returns organizationId directly
 *   4. GET /organizations/my — fallback if /users/me fails
 *
 * Concurrent callers share a single in-flight Promise.
 * The resolved ID is persisted in the auth store so path 1 is hit on all
 * subsequent calls within the same session.
 */
export async function resolveOrganizationId(): Promise<string | null> {
    // ── 1. Fast path ────────────────────────────────────────────────────────
    const cached = getStoredOrganizationId()
    if (cached) return cached

    // Must be authenticated
    const token = getStoredToken()
    if (!token) return null

    // ── 2. JWT claims — no network ───────────────────────────────────────────
    const fromJwt = extractOrgFromJwt(token)
    if (fromJwt) {
        useAuthStore.getState().setOrganizationId(fromJwt)
        return fromJwt
    }

    // ── 3 & 4. Network fallback (deduplicated) ────────────────────────────────
    if (_inflight) return _inflight

    _inflight = (async (): Promise<string | null> => {
        // Primary: GET /api/users/me — may expose organizationId/tenantId directly
        try {
            const me = await AuthService.getMe()
            const id = (me?.organizationId ?? me?.tenantId ?? null) as string | null
            if (id) {
                useAuthStore.getState().setOrganizationId(id)
                return id
            }
        } catch {
            // /api/users/me unavailable — try the organisations list
        }

        // Fallback: GET /api/organizations/my (enveloped response)
        try {
            const res = await OrganizationControllerService.listMyOrganizations()
            const id = res?.data?.[0]?.id ?? null
            if (id) {
                useAuthStore.getState().setOrganizationId(id)
                return id
            }
        } catch {
            // Service unreachable
        }

        return null
    })().finally(() => {
        _inflight = null
    })

    return _inflight
}

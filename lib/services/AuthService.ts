import { getStoredToken, useAuthStore } from '@/lib/stores/auth.store';
import { API_PREFIX, unwrap, clientAuthHeaders } from '@/lib/api';

const authFetch = (endpoint: string, options: RequestInit = {}, token?: string): Promise<Response> => {
    const tok = token ?? getStoredToken();
    return fetch(`${API_PREFIX}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...clientAuthHeaders(),
            ...(tok ? { Authorization: `Bearer ${tok}` } : {}),
            ...(options.headers ?? {}),
        },
    });
};

export class AuthService {
    /**
     * The backend is stateless (JWT). There is no server-side logout endpoint, so logout is
     * purely client-side (clearing the auth store). Kept for API compatibility.
     */
    static async logout(_token?: string): Promise<void> {
        // No-op on the server. Callers should clear the local auth store.
        return;
    }

    /**
     * POST /api/auth/forgot-password (public)
     * Discovers the password-reset contexts for a principal (email/username/phone).
     * Returns the raw payload (selectionToken + contexts) so the caller can continue the flow.
     */
    static async forgotPassword(principal: string): Promise<Record<string, any>> {
        const res = await fetch(`${API_PREFIX}/auth/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...clientAuthHeaders() },
            body: JSON.stringify({ principal }),
        });
        if (!res.ok && res.status !== 204) {
            let msg = `Erreur serveur (${res.status})`;
            try { const e = await res.json(); msg = e.message || e.errorCode || msg; } catch { /* ignore */ }
            throw new Error(msg);
        }
        try { return unwrap<Record<string, any>>(await res.json()); } catch { return {}; }
    }

    /**
     * POST /api/auth/reset-password (public)
     * Uses the reset token issued by /api/auth/password-reset/issue to set a new password.
     */
    static async resetPassword(resetToken: string, newPassword: string): Promise<void> {
        const res = await fetch(`${API_PREFIX}/auth/reset-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...clientAuthHeaders() },
            body: JSON.stringify({ resetToken, newPassword }),
        });
        if (!res.ok) {
            let msg = 'Lien invalide, expiré ou déjà utilisé.';
            try { const err = await res.json(); msg = err.message || err.errorCode || msg; } catch { /* ignore */ }
            throw new Error(msg);
        }
    }

    /**
     * GET /api/users/me
     * Returns the full profile of the authenticated user.
     */
    static async getMe(): Promise<Record<string, any>> {
        const res = await authFetch('/users/me');
        if (!res.ok) throw new Error(`Erreur ${res.status}`);
        return unwrap<Record<string, any>>(await res.json());
    }

    /**
     * Ensures tenantId (and optionally organizationId) are in the auth store.
     * Tries three strategies in order — stops as soon as tenantId is resolved:
     *   1. Already in store → immediate return
     *   2. JWT payload decode → zero-cost, no network
     *   3. GET /api/users/me → Bearer-only request (no X-Tenant-Id required)
     *
     * Returns true if tenantId is available after the call, false if session is broken.
     */
    static async bootstrapSession(): Promise<boolean> {
        // 1. Already complete
        if (useAuthStore.getState().tenantId) return true;

        // 2. Try JWT claims — no network
        const tenantFromJwt = AuthService._tenantFromJwt();
        if (tenantFromJwt) {
            useAuthStore.getState().setTenantId(tenantFromJwt);
            return true;
        }

        // 3. GET /api/users/me with Bearer only
        try {
            const res = await authFetch('/users/me');
            if (res.ok) {
                const body = unwrap<Record<string, any>>(await res.json());
                const tenantId: string | null = body?.tenantId ?? null;
                const orgId: string | null = body?.organizations?.[0]?.organizationId ?? null;
                if (tenantId) useAuthStore.getState().setTenantId(tenantId);
                const currentOrg = useAuthStore.getState().organizationId;
                if (orgId && !currentOrg) useAuthStore.getState().setOrganizationId(orgId);
                if (tenantId) return true;
            }
        } catch {
            // fall through
        }

        // 4. GET /api/actors/me — accessible without tenantId, response contains tenantId
        try {
            const res = await authFetch('/actors/me');
            if (res.ok) {
                const body = unwrap<Record<string, any>>(await res.json());
                const tenantId: string | null = body?.tenantId ?? null;
                if (tenantId) {
                    useAuthStore.getState().setTenantId(tenantId);
                    return true;
                }
            }
        } catch {
            // fall through
        }

        return false; // session is broken — caller should show reconnect UI
    }

    /** Decodes tenantId from the JWT payload without any side effects. */
    private static _tenantFromJwt(): string | null {
        try {
            const raw = localStorage.getItem('comops-auth');
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            const token: string | null = parsed?.state?.token ?? null;
            if (!token) return null;
            const b64 = token.split('.')[1];
            if (!b64) return null;
            const payload = JSON.parse(atob(b64.replace(/-/g, '+').replace(/_/g, '/')));
            return (
                payload?.tenantId ??
                payload?.tenant_id ??
                payload?.tid ??
                payload?.ctx ??
                payload?.context ??
                payload?.contextId ??
                null
            );
        } catch {
            return null;
        }
    }
}

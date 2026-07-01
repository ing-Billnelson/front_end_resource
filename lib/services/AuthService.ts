import { getAuthToken, getStoredTenantId, getStoredOrganizationId, useAuthStore, resolveOrganizationFromJwt, resolveTenantFromJwt } from '@/lib/stores/auth.store';

import { API_PREFIX } from '@/lib/api-config';

const _API_PREFIX = API_PREFIX;

// Client credentials are injected server-side by the BFF proxy — no-op here.
const _clientHeaders = (): Record<string, string> => ({});

const _unwrap = <T>(body: any): T => {
    if (body && typeof body === 'object' && 'data' in body && ('success' in body || 'message' in body)) {
        return body.data as T;
    }
    return body as T;
};

const _authFetch = (endpoint: string, options: RequestInit = {}): Promise<Response> => {
    const tok = getAuthToken();
    const tenantId = useAuthStore.getState().tenantId ?? getStoredTenantId();
    const organizationId = useAuthStore.getState().organizationId ?? getStoredOrganizationId();
    return fetch(`${_API_PREFIX}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ..._clientHeaders(),
            ...(tok ? { Authorization: `Bearer ${tok}` } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
            ...(organizationId ? { 'X-Organization-Id': organizationId } : {}),
            ...(options.headers ?? {}),
        },
    });
};

export class AuthService {
    static async logout(_token?: string): Promise<void> {
        return;
    }

    static async forgotPassword(principal: string): Promise<Record<string, any>> {
        const res = await fetch(`${_API_PREFIX}/auth/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ..._clientHeaders() },
            body: JSON.stringify({ principal }),
        });
        if (!res.ok && res.status !== 204) {
            let msg = `Erreur serveur (${res.status})`;
            try { const e = await res.json(); msg = e.message || e.errorCode || msg; } catch { /* ignore */ }
            throw new Error(msg);
        }
        try { return _unwrap<Record<string, any>>(await res.json()); } catch { return {}; }
    }

    static async resetPassword(resetToken: string, newPassword: string): Promise<void> {
        const res = await fetch(`${_API_PREFIX}/auth/reset-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ..._clientHeaders() },
            body: JSON.stringify({ resetToken, newPassword }),
        });
        if (!res.ok) {
            let msg = 'Lien invalide, expiré ou déjà utilisé.';
            try { const err = await res.json(); msg = err.message || err.errorCode || msg; } catch { /* ignore */ }
            throw new Error(msg);
        }
    }

    static async getMe(): Promise<Record<string, any>> {
        const res = await _authFetch('/users/me');
        if (!res.ok) throw new Error(`Erreur ${res.status}`);
        return _unwrap<Record<string, any>>(await res.json());
    }

    /**
     * Ensures tenantId is in the auth store.
     * Tries 4 strategies in order — stops as soon as tenantId is resolved.
     * Returns true if tenantId is available, false if session is broken.
     */
    static async bootstrapSession(): Promise<boolean> {
        resolveTenantFromJwt();
        if (useAuthStore.getState().tenantId) {
            resolveOrganizationFromJwt();
            return true;
        }

        // JWT claims — no network
        const fromJwt = AuthService._tenantFromJwt();
        if (fromJwt) {
            useAuthStore.getState().setTenantId(fromJwt);
            return true;
        }

        // 3. GET /api/users/me
        try {
            const res = await _authFetch('/users/me');
            if (res.ok) {
                const body = _unwrap<Record<string, any>>(await res.json());
                const tenantId: string | null = body?.tenantId ?? null;
                const orgId: string | null = body?.organizations?.[0]?.organizationId ?? null;
                if (tenantId) useAuthStore.getState().setTenantId(tenantId);
                if (orgId && !useAuthStore.getState().organizationId) useAuthStore.getState().setOrganizationId(orgId);
                if (tenantId) return true;
            }
        } catch { /* fall through */ }

        // 4. GET /api/actors/me — returns tenantId in body
        try {
            const res = await _authFetch('/actors/me');
            if (res.ok) {
                const body = _unwrap<Record<string, any>>(await res.json());
                const tenantId: string | null = body?.tenantId ?? null;
                if (tenantId) { useAuthStore.getState().setTenantId(tenantId); return true; }
            }
        } catch { /* fall through */ }

        return false;
    }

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
            return payload?.tenantId ?? payload?.tenant_id ?? payload?.tid ?? payload?.ctx ?? payload?.contextId ?? null;
        } catch { return null; }
    }
}

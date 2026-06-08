import { getStoredToken } from '@/lib/stores/auth.store';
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
}

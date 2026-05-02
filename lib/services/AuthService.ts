import { getStoredToken } from '@/lib/stores/auth.store';
import { API_BASE_URL } from '@/lib/api';

const authFetch = (endpoint: string, options: RequestInit = {}, token?: string): Promise<Response> => {
    const tok = token ?? getStoredToken();
    return fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(tok ? { Authorization: `Bearer ${tok}` } : {}),
            ...(options.headers ?? {}),
        },
    });
};

export class AuthService {
    /**
     * POST /auth/logout
     * Enregistre la déconnexion dans l'audit.
     * Le JWT reste valide côté serveur (stateless) — le client doit supprimer le token.
     * Ne rejette jamais : la déconnexion locale doit se faire même si l'API est indisponible.
     */
    static async logout(token?: string): Promise<void> {
        try {
            await authFetch('/auth/logout', { method: 'POST' }, token);
        } catch {
            // Jamais bloquant
        }
    }

    /**
     * POST /auth/forgot-password (public)
     * Envoie un email de réinitialisation. Retourne toujours 204 pour des raisons de sécurité.
     */
    static async forgotPassword(email: string): Promise<void> {
        const res = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email }),
        });
        // 204 = ok, tout autre code sans corps d'erreur est aussi ok (sécurité)
        if (!res.ok && res.status !== 204) {
            throw new Error(`Erreur serveur (${res.status})`);
        }
    }

    /**
     * POST /auth/reset-password (public)
     * Utilise le token reçu par email pour changer le mot de passe.
     * 204 = succès | 400 = token invalide/expiré/déjà utilisé
     */
    static async resetPassword(token: string, newPassword: string): Promise<void> {
        const res = await fetch(`${API_BASE_URL}/auth/reset-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token, newPassword }),
        });
        if (!res.ok) {
            let msg = 'Lien invalide, expiré ou déjà utilisé.';
            try { const err = await res.json(); msg = err.message || msg; } catch { /* ignore */ }
            throw new Error(msg);
        }
    }

    /**
     * PATCH /auth/me/password
     * Change le mot de passe de l'utilisateur connecté (doit fournir l'ancien).
     * 204 = succès | 400 = currentPassword incorrect
     */
    static async changePassword(currentPassword: string, newPassword: string): Promise<void> {
        const res = await authFetch('/auth/me/password', {
            method: 'PATCH',
            body: JSON.stringify({ currentPassword, newPassword }),
        });
        if (!res.ok) {
            let msg = res.status === 400 ? 'Mot de passe actuel incorrect.' : `Erreur ${res.status}`;
            try { const err = await res.json(); msg = err.message || msg; } catch { /* ignore */ }
            throw new Error(msg);
        }
    }

    /**
     * GET /auth/me
     * Retourne le profil complet de l'utilisateur connecté.
     */
    static async getMe(): Promise<Record<string, any>> {
        const res = await authFetch('/auth/me');
        if (!res.ok) throw new Error(`Erreur ${res.status}`);
        return res.json();
    }
}

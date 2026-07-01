import { ApiError } from "@/lib/generated/core/ApiError";
import { FetchAbortedError, FetchTimeoutError } from "@/lib/http/fetch-with-timeout";

type ApiBody = { message?: string; errorCode?: string };

export function formatPersonnelApiError(error: unknown): string {
    if (error instanceof FetchTimeoutError) {
        return "Le serveur met trop de temps à répondre. Vérifiez votre connexion et réessayez.";
    }
    if (error instanceof FetchAbortedError) {
        return "Requête annulée.";
    }
    if (error instanceof ApiError) {
        const body = (error.body ?? {}) as ApiBody;
        const code = body.errorCode ?? "";
        const detail = body.message?.trim();
        if (error.status === 401) return "Session expirée. Reconnectez-vous.";
        if (error.status === 403) {
            return detail || "Vous n'avez pas les droits pour effectuer cette action.";
        }
        if (error.status === 404) return detail || "Ressource introuvable.";
        if (error.status === 409) {
            return detail || "Un membre ou un compte existe déjà avec cet email.";
        }
        if (error.status === 400 || error.status === 422) {
            return detail || "Données invalides. Vérifiez les champs obligatoires.";
        }
        if (error.status >= 500) {
            return detail || "Le serveur est indisponible. Réessayez dans quelques instants.";
        }
        if (detail && detail !== "Bad Request") return detail;
        return `Erreur serveur (${error.status}).`;
    }
    const raw = error instanceof Error ? error.message : String(error ?? "");
    if (!raw || raw === "Failed to fetch" || /network/i.test(raw)) {
        return "Impossible de joindre le serveur. Vérifiez votre connexion réseau.";
    }
    if (raw.includes("Aucune organisation")) {
        return "Aucune organisation sélectionnée. Choisissez une organisation dans le menu.";
    }
    return raw;
}

export async function throwIfNotOk(res: Response, fallback = "Erreur lors de la requête."): Promise<void> {
    if (res.ok) return;
    let body: ApiBody = {};
    try { body = await res.json(); } catch { /* ignore */ }
    const err = new Error(body.message || body.errorCode || fallback) as Error & { status?: number };
    err.status = res.status;
    throw err;
}

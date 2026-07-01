import { API_PREFIX } from "@/lib/api-config"
import { unwrap } from "@/lib/api-envelope"
import { buildPortalHeaders, getPortalSession, type PortalSession } from "@/lib/portal/session"

export async function portalFetch<T>(
    path: string,
    options: RequestInit = {},
    session?: PortalSession | null,
): Promise<T> {
    const ctx = session ?? getPortalSession()
    if (!ctx) throw new Error("Session portail expirée. Reconnectez-vous.")

    const url = path.startsWith("/api/") ? `${API_PREFIX}${path.replace(/^\/api/, "")}` : `${API_PREFIX}${path}`

    const res = await fetch(url, {
        ...options,
        headers: {
            ...buildPortalHeaders(ctx),
            ...(options.headers ?? {}),
        },
    })

    if (!res.ok) {
        let msg = `Erreur ${res.status}`
        try {
            const err = await res.json()
            msg = err.message || err.errorCode || msg
        } catch {
            /* ignore */
        }
        throw new Error(msg)
    }

    if (res.status === 204) return {} as T
    const json = await res.json()
    return unwrap<T>(json)
}

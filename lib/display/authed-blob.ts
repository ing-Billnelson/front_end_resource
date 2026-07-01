import { buildApiSessionHeaders } from "@/lib/auth/ensure-session"
import { clientAuthHeaders } from "@/lib/api-config"
import { resolveImageSrc } from "@/lib/display/image-url"

/**
 * Fetches a protected file through the BFF with the current admin session headers.
 */
export async function fetchAuthedBlob(src: string): Promise<Blob | null> {
    const url = resolveImageSrc(src)
    if (!url) return null

    try {
        const sessionHeaders = await buildApiSessionHeaders()
        const res = await fetch(url, {
            headers: {
                ...clientAuthHeaders(),
                ...sessionHeaders,
            },
        })
        if (!res.ok) {
            console.warn(`[fetchAuthedBlob] ${res.status} ${url}`)
            return null
        }
        return res.blob()
    } catch (error) {
        console.warn("[fetchAuthedBlob]", error)
        return null
    }
}

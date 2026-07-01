import { proxyAssetUrl } from "@/lib/api"

/** Normalise une URI backend (relative ou absolue) pour l'affichage via le BFF. */
export function resolveImageSrc(src?: string | null): string | undefined {
    if (!src) return undefined
    const trimmed = src.trim()
    if (!trimmed) return undefined
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed
    return proxyAssetUrl(trimmed)
}

/** Indique si l'URL pointe vers un fichier protégé du backend (/api/files/). */
export function isProtectedImageUrl(url: string): boolean {
    try {
        const pathname = new URL(url, window.location.origin).pathname
        return pathname.includes("/files/") || pathname.includes("/api/files/")
    } catch {
        return url.includes("/files/") || url.includes("/api/files/")
    }
}

/** URL publique (ui-avatars, CDN…) — pas besoin de JWT pour l'afficher. */
export function isPublicImageUrl(url: string): boolean {
    return !isProtectedImageUrl(url)
}

export function getVisualUri(entity: {
    logoUri?: string | null
    logoUrl?: string | null
    photoUri?: string | null
    name?: string | null
}): string | undefined {
    return resolveImageSrc(entity.logoUri ?? entity.logoUrl ?? entity.photoUri ?? undefined)
}

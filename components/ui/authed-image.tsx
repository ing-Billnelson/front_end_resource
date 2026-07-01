"use client"

import { useEffect, useState } from "react"
import { fetchAuthedBlob } from "@/lib/display/authed-blob"
import { isProtectedImageUrl, resolveImageSrc } from "@/lib/display/image-url"
import { cn } from "@/lib/utils"

interface AuthedImageProps {
    src?: string | null
    alt?: string
    className?: string
    fallback?: React.ReactNode
}

/**
 * Affiche une image de profil / logo :
 * - URLs publiques (ui-avatars.com, CDN…) → balise img directe
 * - Fichiers backend (/api/files/{id}) → fetch authentifié + blob URL
 */
export function AuthedImage({ src, alt = "", className, fallback = null }: AuthedImageProps) {
    const resolved = resolveImageSrc(src)
    const [displayUrl, setDisplayUrl] = useState<string | null>(null)
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        setFailed(false)
        if (!resolved) {
            setDisplayUrl(null)
            return
        }

        if (!isProtectedImageUrl(resolved)) {
            setDisplayUrl(resolved)
            return
        }

        let objectUrl: string | null = null
        let cancelled = false

        const load = async () => {
            const blob = await fetchAuthedBlob(resolved)
            if (!blob || cancelled) {
                if (!cancelled) setFailed(true)
                return
            }
            objectUrl = URL.createObjectURL(blob)
            if (!cancelled) setDisplayUrl(objectUrl)
        }

        load()
        return () => {
            cancelled = true
            if (objectUrl) URL.revokeObjectURL(objectUrl)
        }
    }, [resolved])

    if (!resolved || failed || !displayUrl) return <>{fallback}</>

    return (
        <img
            src={displayUrl}
            alt={alt}
            className={cn("h-full w-full object-cover", className)}
            onError={() => setFailed(true)}
        />
    )
}

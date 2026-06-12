"use client"

import { useEffect, useState } from "react"
import { clientAuthHeaders } from "@/lib/api"
import { getStoredToken, getStoredTenantId, getStoredOrganizationId } from "@/lib/stores/auth.store"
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
            try {
                const token = getStoredToken()
                const tenantId = getStoredTenantId()
                const organizationId = getStoredOrganizationId()
                const res = await fetch(resolved, {
                    headers: {
                        ...clientAuthHeaders(),
                        ...(token ? { Authorization: `Bearer ${token}` } : {}),
                        ...(tenantId ? { "X-Tenant-Id": tenantId } : {}),
                        ...(organizationId ? { "X-Organization-Id": organizationId } : {}),
                    },
                })
                if (!res.ok || cancelled) return
                objectUrl = URL.createObjectURL(await res.blob())
                if (!cancelled) setDisplayUrl(objectUrl)
            } catch {
                if (!cancelled) setFailed(true)
            }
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

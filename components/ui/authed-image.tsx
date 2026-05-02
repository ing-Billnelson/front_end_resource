"use client"

import { useEffect, useState } from "react"
import { getStoredToken, getStoredOrganizationId } from "@/lib/stores/auth.store"

interface AuthedImageProps {
    src?: string | null
    alt?: string
    className?: string
    fallback?: React.ReactNode
}

/**
 * Loads a backend-protected image via fetch+JWT and renders it from a blob URL.
 * Prevents the browser from showing its native Basic-Auth dialog when the
 * backend returns 401 WWW-Authenticate on /files/* endpoints.
 */
export function AuthedImage({ src, alt = "", className, fallback = null }: AuthedImageProps) {
    const [blobUrl, setBlobUrl] = useState<string | null>(null)

    useEffect(() => {
        if (!src) return
        let objectUrl: string | null = null
        let cancelled = false

        const load = async () => {
            try {
                const token = getStoredToken()
                const tenantId = getStoredOrganizationId()
                const res = await fetch(src, {
                    headers: {
                        ...(token ? { Authorization: `Bearer ${token}` } : {}),
                        ...(tenantId ? { 'X-Tenant-ID': tenantId } : {}),
                    },
                })
                if (!res.ok || cancelled) return
                const blob = await res.blob()
                if (cancelled) return
                objectUrl = URL.createObjectURL(blob)
                setBlobUrl(objectUrl)
            } catch {
                // silently ignore — fallback will render
            }
        }

        load()
        return () => {
            cancelled = true
            if (objectUrl) URL.revokeObjectURL(objectUrl)
        }
    }, [src])

    if (!blobUrl) return <>{fallback}</>

    return (
        <img
            src={blobUrl}
            alt={alt}
            className={className ?? "h-full w-full object-cover"}
        />
    )
}

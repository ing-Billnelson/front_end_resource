"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"
import { BACKEND_TYPE_BY_PORTAL_TIER, type PortalTierType } from "@/lib/portal/config"
import { getPortalSession } from "@/lib/portal/session"

type PortalRouteGuardProps = {
    tierType: PortalTierType
    children: React.ReactNode
}

/**
 * Vérifie la session portail et que le type de tiers correspond à la route.
 */
export function PortalRouteGuard({ tierType, children }: PortalRouteGuardProps) {
    const router = useRouter()

    useEffect(() => {
        const session = getPortalSession()
        if (!session) {
            router.replace("/portal/login")
            return
        }

        const allowed = BACKEND_TYPE_BY_PORTAL_TIER[tierType]
        const stored = session.tierType.toLowerCase()
        if (stored && !allowed.includes(stored)) {
            const fallback = `/portal/${stored === "customer" ? "client" : stored === "supplier" ? "fournisseur" : stored === "prospect" ? "prospect" : "commercial"}`
            router.replace(fallback)
        }
    }, [tierType, router])

    const session = typeof window !== "undefined" ? getPortalSession() : null
    if (!session) {
        return (
            <div className="min-h-screen bg-[#f6f8fc] flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
            </div>
        )
    }

    return <>{children}</>
}

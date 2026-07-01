"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"
import { PORTAL_ROUTE_BY_BACKEND_TYPE } from "@/lib/portal/config"
import { getPortalSession } from "@/lib/portal/session"

export default function PortalRedirect() {
    const router = useRouter()

    useEffect(() => {
        const session = getPortalSession()
        if (!session) { router.replace('/portal/login'); return }
        router.replace(PORTAL_ROUTE_BY_BACKEND_TYPE[session.tierType] || '/portal/login')
    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </div>
    )
}

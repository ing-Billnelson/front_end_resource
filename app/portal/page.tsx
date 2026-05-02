"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

const ROUTE_MAP: Record<string, string> = {
    customer:  '/portal/client',
    supplier:  '/portal/fournisseur',
    agent:     '/portal/commercial',
    prospect:  '/portal/prospect',
}

export default function PortalRedirect() {
    const router = useRouter()

    useEffect(() => {
        const token = localStorage.getItem('portalToken')
        if (!token) { router.replace('/portal/login'); return }
        const type = localStorage.getItem('portalTierType') || ''
        router.replace(ROUTE_MAP[type] || '/portal/login')
    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </div>
    )
}

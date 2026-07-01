"use client"

import { useEffect, useState } from "react"
import { AlertCircle, FileSpreadsheet, Truck } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { portalFetch } from "@/lib/portal/request"
import type { PortalSession } from "@/lib/portal/session"

type CommercialDocument = {
    id?: string
    documentNumber?: string
    status?: string
    totalAmount?: number
    currency?: string
    createdAt?: string
    counterparty?: { id?: string; name?: string }
}

type PortalCommercialDocumentsTabProps = {
    session: PortalSession
    kind: "devis" | "bons_livraison"
    tierType: "client" | "fournisseur" | "prospect"
}

const ENDPOINTS = {
    devis: "/api/factures-proforma",
    bons_livraison: "/api/bons-livraison",
} as const

const TITLES = {
    devis: "Devis",
    bons_livraison: "Bons de livraison",
} as const

const ICONS = {
    devis: FileSpreadsheet,
    bons_livraison: Truck,
} as const

function fmtDate(d?: string) {
    if (!d) return "—"
    return new Date(d).toLocaleDateString("fr-FR")
}

function fmtAmount(v?: number, currency?: string) {
    if (v == null) return "—"
    return `${v.toLocaleString("fr-FR")} ${currency || "XAF"}`
}

export function PortalCommercialDocumentsTab({
    session,
    kind,
    tierType,
}: PortalCommercialDocumentsTabProps) {
    const [items, setItems] = useState<CommercialDocument[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const Icon = ICONS[kind]
    const title = TITLES[kind]

    useEffect(() => {
        const load = async () => {
            setLoading(true)
            setError(null)
            try {
                const data = await portalFetch<CommercialDocument[]>(ENDPOINTS[kind], {}, session)
                const list = Array.isArray(data) ? data : []
                const filtered = list.filter(
                    (doc) => !doc.counterparty?.id || doc.counterparty.id === session.tierId,
                )
                setItems(filtered)
            } catch (e) {
                setError(e instanceof Error ? e.message : "Service indisponible")
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [session, kind, tierType])

    if (loading) {
        return (
            <div className="flex items-center justify-center py-10">
                <p className="text-sm text-muted-foreground">Chargement des {title.toLowerCase()}…</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center py-10 gap-2 text-amber-600">
                <AlertCircle className="h-8 w-8" />
                <p className="text-sm font-medium">{error}</p>
                <p className="text-xs text-muted-foreground text-center max-w-sm">
                    Les {title.toLowerCase()} seront affichés dès que le service commercial sera accessible avec votre compte tiers.
                </p>
            </div>
        )
    }

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-10 gap-2">
                <Icon className="h-10 w-10 text-gray-200" />
                <p className="text-sm text-gray-400">Aucun {title.toLowerCase()} enregistré</p>
            </div>
        )
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-xs">
                <thead className="bg-gray-50">
                    <tr>
                        {["N°", "Date", "Statut", "Montant TTC"].map((h) => (
                            <th key={h} className="px-4 py-3 text-left font-semibold text-gray-600">
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    {items.map((doc) => (
                        <tr key={doc.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-mono font-medium text-gray-700">
                                {doc.documentNumber || doc.id?.slice(0, 8) || "—"}
                            </td>
                            <td className="px-4 py-3 text-gray-600">{fmtDate(doc.createdAt)}</td>
                            <td className="px-4 py-3">
                                <Badge variant="outline" className="text-[10px] bg-white">
                                    {doc.status || "—"}
                                </Badge>
                            </td>
                            <td className="px-4 py-3 font-semibold text-gray-800">
                                {fmtAmount(doc.totalAmount, doc.currency)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

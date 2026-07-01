"use client"

import { useEffect, useState } from "react"
import { BANKING_API_URL } from "@/lib/api"
import { getStoredToken } from "@/lib/stores/auth.store"
import { resolveOrganizationId } from "@/lib/auth/resolve-org"
import { buildPortalHeaders, getPortalSession } from "@/lib/portal/session"
import { Banknote, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface Payment {
    id: string
    date?: string
    createdAt?: string
    amount?: number
    montant?: number
    paymentMethod?: string
    modePaiement?: string
    reference?: string
    memo?: string
    status?: string
    statut?: string
    invoiceId?: string
    invoiceNumber?: string
}

interface PaymentsTabProps {
    tierId: string
    tierType: 'client' | 'fournisseur' | 'commercial' | 'prospect'
    authMode?: 'admin' | 'portal'
}

const MODE_LABELS: Record<string, string> = {
    TRANSFER: 'Virement', CHECK: 'Chèque', CASH: 'Espèces',
    MOBILE_MONEY: 'Mobile Money', CARD: 'Carte',
}

function fmtDate(d?: string) {
    if (!d) return '—'
    return new Date(d).toLocaleDateString('fr-FR')
}

function fmtAmount(v?: number, credit = true) {
    if (v == null) return '—'
    const sign = credit ? '+' : '-'
    return `${sign}${v.toLocaleString('fr-FR')} XAF`
}

export function PaymentsTab({ tierId, tierType, authMode = 'admin' }: PaymentsTabProps) {
    const [payments, setPayments] = useState<Payment[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const load = async () => {
            setLoading(true)
            setError(null)
            try {
                const param = tierType === 'fournisseur' ? 'supplierId' : 'customerId'
                const url = `${BANKING_API_URL}/payments?${param}=${tierId}`

                let headers: Record<string, string>
                if (authMode === 'portal') {
                    const session = getPortalSession()
                    if (!session) throw new Error('Session portail expirée')
                    headers = buildPortalHeaders(session)
                } else {
                    const token = getStoredToken()
                    const orgId = await resolveOrganizationId()
                    headers = {
                        Authorization: `Bearer ${token ?? ''}`,
                        'X-Organization-Id': orgId ?? '',
                    }
                }

                const res = await fetch(url, { headers })
                if (!res.ok) throw new Error(`HTTP ${res.status}`)
                const data = await res.json()
                setPayments(Array.isArray(data) ? data : (data.content ?? data.items ?? []))
            } catch {
                setError('Service bancaire indisponible')
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [tierId, tierType, authMode]) // eslint-disable-line react-hooks/exhaustive-deps

    if (loading) {
        return (
            <div className="flex items-center justify-center py-10">
                <p className="text-sm text-muted-foreground">Chargement des paiements…</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center py-10 gap-2 text-amber-600">
                <AlertCircle className="h-8 w-8" />
                <p className="text-sm font-medium">{error}</p>
                <p className="text-xs text-muted-foreground">Vérifiez que le service bancaire est démarré</p>
            </div>
        )
    }

    if (payments.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-10 gap-2">
                <Banknote className="h-10 w-10 text-gray-200" />
                <p className="text-sm text-gray-400">Aucun paiement enregistré</p>
            </div>
        )
    }

    const total = payments.reduce((s, p) => s + (p.amount ?? p.montant ?? 0), 0)

    return (
        <div className="space-y-3">
            <div className="flex justify-end px-4">
                <span className="text-xs text-gray-500">Total : </span>
                <span className="text-xs font-semibold text-green-700 ml-1">{total.toLocaleString('fr-FR')} XAF</span>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-xs">
                    <thead className="bg-gray-50">
                        <tr>
                            {['Date', 'Mode', 'Référence', 'Réf Facture', 'Mémo', 'Montant'].map(h => (
                                <th key={h} className="px-4 py-3 text-left font-semibold text-gray-600">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {payments.map(p => {
                            const mode = p.paymentMethod || p.modePaiement || ''
                            return (
                                <tr key={p.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 text-gray-600 font-medium">{fmtDate(p.date || p.createdAt)}</td>
                                    <td className="px-4 py-3">
                                        <Badge variant="outline" className="text-[10px] bg-white">
                                            {MODE_LABELS[mode] || mode || '—'}
                                        </Badge>
                                    </td>
                                    <td className="px-4 py-3 font-mono text-gray-500">{p.reference || '—'}</td>
                                    <td className="px-4 py-3 font-mono text-gray-400">{p.invoiceNumber || p.invoiceId?.slice(0, 8) || '—'}</td>
                                    <td className="px-4 py-3 text-gray-500 max-w-[150px] truncate" title={p.memo}>{p.memo || '—'}</td>
                                    <td className="px-4 py-3 font-semibold text-green-700">
                                        {fmtAmount(p.amount ?? p.montant, tierType !== 'fournisseur')}
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

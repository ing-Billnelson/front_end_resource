"use client"

import { useEffect, useState } from "react"
import { FACTURATION_API_URL } from "@/lib/api"
import { getStoredToken } from "@/lib/stores/auth.store"
import { resolveOrganizationId } from "@/lib/auth/resolve-org"
import { buildPortalHeaders, getPortalSession } from "@/lib/portal/session"
import { FileText, Calendar, ExternalLink, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface Invoice {
    id: string
    numero?: string
    invoiceNumber?: string
    date?: string
    createdAt?: string
    montantTTC?: number
    totalAmount?: number
    amount?: number
    statut?: string
    status?: string
    echeance?: string
    dueDate?: string
}

interface InvoicesTabProps {
    tierId: string
    tierType: 'client' | 'fournisseur' | 'commercial' | 'prospect'
    /** Utilise le token portail tiers au lieu de la session back-office */
    authMode?: 'admin' | 'portal'
}

const STATUS_COLORS: Record<string, string> = {
    DRAFT: 'bg-gray-100 text-gray-700',
    SENT: 'bg-blue-100 text-blue-700',
    PAID: 'bg-green-100 text-green-700',
    OVERDUE: 'bg-red-100 text-red-700',
    CANCELLED: 'bg-gray-100 text-gray-500',
    brouillon: 'bg-gray-100 text-gray-700',
    envoée: 'bg-blue-100 text-blue-700',
    payée: 'bg-green-100 text-green-700',
    'en retard': 'bg-red-100 text-red-700',
    annulée: 'bg-gray-100 text-gray-500',
}

const STATUS_LABELS: Record<string, string> = {
    DRAFT: 'Brouillon', SENT: 'Envoyée', PAID: 'Payée',
    OVERDUE: 'En retard', CANCELLED: 'Annulée',
    brouillon: 'Brouillon', envoée: 'Envoyée', payée: 'Payée',
    'en retard': 'En retard', annulée: 'Annulée',
}

function fmtDate(d?: string) {
    if (!d) return '—'
    return new Date(d).toLocaleDateString('fr-FR')
}

function fmtAmount(v?: number) {
    if (v == null) return '—'
    return v.toLocaleString('fr-FR') + ' XAF'
}

export function InvoicesTab({ tierId, tierType, authMode = 'admin' }: InvoicesTabProps) {
    const [invoices, setInvoices] = useState<Invoice[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const load = async () => {
            setLoading(true)
            setError(null)
            try {
                const param = tierType === 'fournisseur' ? 'supplierId' : 'customerId'
                const url = `${FACTURATION_API_URL}/invoices?${param}=${tierId}`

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
                setInvoices(Array.isArray(data) ? data : (data.content ?? data.items ?? []))
            } catch {
                setError('Service de facturation indisponible')
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [tierId, tierType, authMode]) // eslint-disable-line react-hooks/exhaustive-deps

    if (loading) {
        return (
            <div className="flex items-center justify-center py-10">
                <p className="text-sm text-muted-foreground">Chargement des factures…</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center py-10 gap-2 text-amber-600">
                <AlertCircle className="h-8 w-8" />
                <p className="text-sm font-medium">{error}</p>
                <p className="text-xs text-muted-foreground">Vérifiez que le service de facturation est démarré</p>
            </div>
        )
    }

    if (invoices.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-10 gap-2">
                <FileText className="h-10 w-10 text-gray-200" />
                <p className="text-sm text-gray-400">Aucune facture enregistrée</p>
            </div>
        )
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-xs">
                <thead className="bg-gray-50">
                    <tr>
                        {['N° Facture', 'Date', 'Échéance', 'Montant TTC', 'Statut', ''].map(h => (
                            <th key={h} className="px-4 py-3 text-left font-semibold text-gray-600">{h}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    {invoices.map(inv => {
                        const status = inv.statut || inv.status || ''
                        const colorClass = STATUS_COLORS[status] || 'bg-gray-100 text-gray-600'
                        const label = STATUS_LABELS[status] || status
                        return (
                            <tr key={inv.id} className="hover:bg-gray-50">
                                <td className="px-4 py-3 font-mono font-medium text-gray-700">
                                    {inv.numero || inv.invoiceNumber || inv.id.slice(0, 8)}
                                </td>
                                <td className="px-4 py-3 text-gray-600">{fmtDate(inv.date || inv.createdAt)}</td>
                                <td className="px-4 py-3 text-gray-600">
                                    <span className={inv.echeance && new Date(inv.echeance) < new Date() && status !== 'PAID' && status !== 'payée' ? 'text-red-600 font-medium' : ''}>
                                        {fmtDate(inv.echeance || inv.dueDate)}
                                    </span>
                                </td>
                                <td className="px-4 py-3 font-semibold text-gray-800">
                                    {fmtAmount(inv.montantTTC ?? inv.totalAmount ?? inv.amount)}
                                </td>
                                <td className="px-4 py-3">
                                    <Badge className={`${colorClass} text-[10px]`}>{label || '—'}</Badge>
                                </td>
                                <td className="px-4 py-3">
                                    <Button variant="ghost" size="sm" className="h-6 px-2 text-[11px] text-blue-600"
                                        onClick={() => window.open(`${FACTURATION_API_URL.replace('/api', '')}/invoices/${inv.id}`, '_blank')}>
                                        <ExternalLink className="h-3 w-3" />
                                    </Button>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

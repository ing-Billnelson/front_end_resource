"use client"

import { PortalShell, PortalContext } from "@/components/portal/portal-shell"
import { PortalRouteGuard } from "@/components/portal/portal-route-guard"
import { FileText, AlertTriangle, TrendingDown, Banknote, Tag, Receipt, BadgeCheck } from "lucide-react"

const SEGMENT_LABELS: Record<string, string> = {
    INDIVIDUAL: 'Particulier',
    COMPANY: 'Entreprise',
    RESELLER: 'Revendeur',
}

const OHADA_LABELS: Record<string, string> = {
    ORDINARY: 'Ordinaire',
    STATE: 'État',
    GROUP: 'Groupe',
    DOUBTFUL: 'Douteux',
    MISC: 'Divers',
}

const POTENTIAL_COLORS: Record<string, string> = {
    INDIVIDUAL: 'bg-gray-100 text-gray-700',
    COMPANY:    'bg-blue-100 text-blue-700',
    RESELLER:   'bg-purple-100 text-purple-700',
}

function fmt(n?: number, currency?: string) {
    if (n === undefined || n === null) return '—'
    return `${n.toLocaleString('fr-FR')} ${currency || 'XAF'}`
}

function ClientDashboard({ dashboard }: PortalContext) {
    const inv = dashboard?.invoiceSummary
    const cs  = dashboard?.customerStats

    return (
        <div className="space-y-5">
            {/* Invoice KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total factures</p>
                        <FileText className="h-4 w-4 text-gray-300" />
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{inv?.totalCount ?? '—'}</p>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">En attente</p>
                        <Receipt className="h-4 w-4 text-orange-300" />
                    </div>
                    <p className="text-3xl font-bold text-orange-600">{inv?.pendingCount ?? '—'}</p>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">En retard</p>
                        <AlertTriangle className="h-4 w-4 text-red-300" />
                    </div>
                    <p className="text-3xl font-bold text-red-600">{inv?.overdueCount ?? '—'}</p>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Solde restant</p>
                        <TrendingDown className="h-4 w-4 text-red-300" />
                    </div>
                    <p className={`text-lg font-bold leading-tight ${(inv?.totalOutstandingAmount ?? 0) > 0 ? 'text-red-600' : 'text-green-700'}`}>
                        {fmt(inv?.totalOutstandingAmount, inv?.currency)}
                    </p>
                </div>
            </div>

            {/* Customer profile info */}
            {cs && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h3 className="font-semibold text-gray-900 text-sm mb-4 flex items-center gap-2">
                        <Tag className="h-4 w-4 text-blue-500" /> Profil commercial
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {cs.segment && (
                            <div>
                                <p className="text-xs text-gray-500 mb-1">Segment</p>
                                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${POTENTIAL_COLORS[cs.segment] || 'bg-gray-100 text-gray-700'}`}>
                                    {SEGMENT_LABELS[cs.segment] || cs.segment}
                                </span>
                            </div>
                        )}
                        {cs.ohadaType && (
                            <div>
                                <p className="text-xs text-gray-500 mb-1">Type OHADA</p>
                                <p className="text-sm font-medium text-gray-800">{OHADA_LABELS[cs.ohadaType] || cs.ohadaType}</p>
                            </div>
                        )}
                        {cs.vatSubject !== undefined && (
                            <div>
                                <p className="text-xs text-gray-500 mb-1">Assujetti TVA</p>
                                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cs.vatSubject ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                    {cs.vatSubject ? 'Oui' : 'Non'}
                                </span>
                            </div>
                        )}
                        {/* Sale categories */}
                        <div className="sm:col-span-3">
                            <p className="text-xs text-gray-500 mb-2">Catégories de vente autorisées</p>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    { flag: cs.retailSale,    label: 'Détail' },
                                    { flag: cs.semiWholesale, label: 'Demi-gros' },
                                    { flag: cs.wholesale,     label: 'Gros' },
                                    { flag: cs.superWholesale,label: 'Super-gros' },
                                ].map(({ flag, label }) => (
                                    <span key={label} className={`text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1 ${flag ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-400'}`}>
                                        {flag && <BadgeCheck className="h-3 w-3" />} {label}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Invoice summary details (if available from legacy/extended invoiceSummary) */}
            {inv && (inv.totalAmount !== undefined || inv.paidAmount !== undefined) && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-gray-50">
                        <h3 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                            <Banknote className="h-4 w-4 text-blue-500" /> Récapitulatif facturation
                        </h3>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 divide-x divide-gray-50">
                        {inv.totalAmount !== undefined && (
                            <div className="p-4 text-center">
                                <p className="text-xs text-gray-400 mb-1">Total facturé</p>
                                <p className="text-sm font-bold text-gray-900">{fmt(inv.totalAmount, inv.currency)}</p>
                            </div>
                        )}
                        {inv.paidAmount !== undefined && (
                            <div className="p-4 text-center">
                                <p className="text-xs text-gray-400 mb-1">Payé</p>
                                <p className="text-sm font-bold text-green-700">{fmt(inv.paidAmount, inv.currency)}</p>
                            </div>
                        )}
                        {inv.outstandingAmount !== undefined && (
                            <div className="p-4 text-center">
                                <p className="text-xs text-gray-400 mb-1">Restant</p>
                                <p className={`text-sm font-bold ${(inv.outstandingAmount ?? 0) > 0 ? 'text-red-600' : 'text-green-700'}`}>
                                    {fmt(inv.outstandingAmount, inv.currency)}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default function ClientPortal() {
    return (
        <PortalRouteGuard tierType="client">
            <PortalShell
                tierType="client"
                renderDashboardExtras={(ctx) => <ClientDashboard {...ctx} />}
            />
        </PortalRouteGuard>
    )
}

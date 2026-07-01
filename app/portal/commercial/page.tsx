"use client"

import { PortalShell, PortalContext } from "@/components/portal/portal-shell"
import { PortalRouteGuard } from "@/components/portal/portal-route-guard"
import { Briefcase, MapPin, Star, TrendingUp, CalendarRange } from "lucide-react"

const AGENT_TYPE_LABELS: Record<string, string> = {
    INTERNAL:    'Agent interne',
    EXTERNAL:    'Agent externe',
    INDEPENDENT: 'Agent indépendant',
}

const AGENT_TYPE_COLORS: Record<string, string> = {
    INTERNAL:    'bg-green-100 text-green-700',
    EXTERNAL:    'bg-blue-100 text-blue-700',
    INDEPENDENT: 'bg-orange-100 text-orange-700',
}

function fmtDate(d?: string) {
    return d ? new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'
}

function CommercialDashboard({ dashboard }: PortalContext) {
    const ag = dashboard?.agentStats

    if (!ag) {
        return (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
                <Briefcase className="h-10 w-10 text-emerald-200 mx-auto mb-3" />
                <p className="text-sm text-gray-500">Suivez vos activités CRM et mettez à jour votre profil depuis le menu.</p>
            </div>
        )
    }

    return (
        <div className="space-y-5">
            {/* Commission + type KPI */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {ag.agentType && (
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Type d'agent</p>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${AGENT_TYPE_COLORS[ag.agentType] || 'bg-gray-100 text-gray-700'}`}>
                            {AGENT_TYPE_LABELS[ag.agentType] || ag.agentType}
                        </span>
                    </div>
                )}
                {ag.commissionRate !== undefined && (
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Commission</p>
                            <TrendingUp className="h-4 w-4 text-emerald-400" />
                        </div>
                        <p className="text-3xl font-bold text-emerald-600">{ag.commissionRate}%</p>
                    </div>
                )}
                {(ag.contractStartDate || ag.contractEndDate) && (
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Contrat</p>
                            <CalendarRange className="h-4 w-4 text-gray-300" />
                        </div>
                        <p className="text-xs text-gray-500">Du {fmtDate(ag.contractStartDate)}</p>
                        <p className="text-xs text-gray-500">au {fmtDate(ag.contractEndDate)}</p>
                    </div>
                )}
            </div>

            {/* Zones + specializations */}
            {(ag.coveredZones || ag.specializations) && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h3 className="font-semibold text-gray-900 text-sm mb-4 flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-emerald-500" /> Périmètre d'activité
                    </h3>
                    <div className="space-y-4">
                        {ag.coveredZones && (
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                                    <MapPin className="h-4 w-4 text-emerald-600" />
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-gray-500 mb-1">Zones couvertes</p>
                                    <p className="text-sm text-gray-900">{ag.coveredZones}</p>
                                </div>
                            </div>
                        )}
                        {ag.specializations && (
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                                    <Star className="h-4 w-4 text-emerald-600" />
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-gray-500 mb-1">Spécialisations</p>
                                    <p className="text-sm text-gray-900">{ag.specializations}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default function CommercialPortal() {
    return (
        <PortalRouteGuard tierType="commercial">
            <PortalShell
                tierType="commercial"
                renderDashboardExtras={(ctx) => <CommercialDashboard {...ctx} />}
            />
        </PortalRouteGuard>
    )
}

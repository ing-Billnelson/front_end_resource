"use client"

import { PortalShell, PortalContext } from "@/components/portal/portal-shell"
import { PortalRouteGuard } from "@/components/portal/portal-route-guard"
import { Target, Zap, TrendingUp, CheckCircle2 } from "lucide-react"

const POTENTIAL_CONFIG: Record<string, { label: string; cls: string }> = {
    LOW:       { label: 'Faible',     cls: 'bg-gray-100 text-gray-700'   },
    MEDIUM:    { label: 'Moyen',      cls: 'bg-yellow-100 text-yellow-700'},
    HIGH:      { label: 'Élevé',      cls: 'bg-orange-100 text-orange-700'},
    STRATEGIC: { label: 'Stratégique',cls: 'bg-red-100 text-red-700'     },
}

const SOURCE_LABELS: Record<string, string> = {
    WEBSITE:        'Site web',
    SOCIAL_NETWORK: 'Réseaux sociaux',
    EVENT:          'Salon / Événement',
    RECOMMENDATION: 'Recommandation',
}

function ProspectDashboard({ dashboard }: PortalContext) {
    const ps = dashboard?.prospectStats

    if (!ps) {
        return (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
                <Target className="h-10 w-10 text-amber-200 mx-auto mb-3" />
                <p className="text-sm text-gray-500">Consultez vos devis et échanges commerciaux dans le menu.</p>
            </div>
        )
    }

    const potential = ps.potential ? POTENTIAL_CONFIG[ps.potential] : null

    return (
        <div className="space-y-5">
            {/* KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {ps.conversionProbability !== undefined && (
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Probabilité</p>
                            <TrendingUp className="h-4 w-4 text-amber-400" />
                        </div>
                        <p className="text-3xl font-bold text-amber-600">{ps.conversionProbability}%</p>
                        <div className="mt-2 w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
                            <div
                                className="h-full bg-amber-400 rounded-full"
                                style={{ width: `${ps.conversionProbability}%` }}
                            />
                        </div>
                    </div>
                )}
                {potential && (
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Potentiel</p>
                            <Zap className="h-4 w-4 text-gray-300" />
                        </div>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${potential.cls}`}>
                            {potential.label}
                        </span>
                    </div>
                )}
                {ps.converted !== undefined && (
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Statut</p>
                            <CheckCircle2 className={`h-4 w-4 ${ps.converted ? 'text-green-500' : 'text-gray-300'}`} />
                        </div>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${ps.converted ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                            {ps.converted ? 'Converti en client' : 'En phase de prospection'}
                        </span>
                    </div>
                )}
            </div>

            {/* Source + details */}
            {ps.source && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h3 className="font-semibold text-gray-900 text-sm mb-4 flex items-center gap-2">
                        <Target className="h-4 w-4 text-amber-500" /> Informations prospect
                    </h3>
                    <div className="flex items-center gap-3 bg-amber-50/50 rounded-xl p-4">
                        <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                            <Target className="h-4 w-4 text-amber-600" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Source d'acquisition</p>
                            <p className="text-sm font-semibold text-gray-900 mt-0.5">
                                {SOURCE_LABELS[ps.source] || ps.source}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default function ProspectPortal() {
    return (
        <PortalRouteGuard tierType="prospect">
            <PortalShell
                tierType="prospect"
                renderDashboardExtras={(ctx) => <ProspectDashboard {...ctx} />}
            />
        </PortalRouteGuard>
    )
}

"use client"

import { useState, useEffect } from 'react'
import { useTiersStore } from '@/lib/tiers/store'
import { Users, Truck, Briefcase, UserPlus, CheckCircle2, TrendingUp, ArrowRightLeft, AlertTriangle } from 'lucide-react'
import { CustomerManagementService } from '@/lib/services/CustomerManagementService'
import { SupplierManagementService } from '@/lib/services/SupplierManagementService'
import { SalesAgentManagementService } from '@/lib/services/SalesAgentManagementService'
import { ProspectManagementService } from '@/lib/services/ProspectManagementService'
import { resolveOrganizationId } from '@/lib/auth/resolve-org'

interface BackendStats {
    total: number
    active: number
    inactive: number
}

export function TiersStats() {
    const { tiers, isLoading } = useTiersStore()
    const [backendStats, setBackendStats] = useState<{
        customers?: BackendStats
        suppliers?: BackendStats
        agents?: BackendStats
        prospects?: BackendStats & { conversions?: number }
        withoutBankAccount?: number
    }>({})
    const [statsLoaded, setStatsLoaded] = useState(false)

    // Fetch backend statistics on mount (best-effort)
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const tenantId = await resolveOrganizationId()
                if (!tenantId) return

                const [custStats, suppStats, agentStats, prospStats, prospConversions] = await Promise.allSettled([
                    CustomerManagementService.getCustomerStatistics(tenantId),
                    SupplierManagementService.getSupplierStatistics(tenantId),
                    SalesAgentManagementService.getAgentStatistics(tenantId),
                    ProspectManagementService.getProspectStatistics(tenantId),
                    ProspectManagementService.getProspectConversionCount(tenantId),
                ])

                setBackendStats({
                    customers: custStats.status === 'fulfilled' ? custStats.value as any : undefined,
                    suppliers: suppStats.status === 'fulfilled' ? suppStats.value as any : undefined,
                    agents: agentStats.status === 'fulfilled' ? agentStats.value as any : undefined,
                    prospects: prospStats.status === 'fulfilled'
                        ? {
                            ...(prospStats.value as any),
                            conversions: prospConversions.status === 'fulfilled' ? prospConversions.value as number : 0,
                        }
                        : undefined,
                })
                setStatsLoaded(true)
            } catch {
                // Fallback to local stats
                setStatsLoaded(false)
            }
        }
        fetchStats()
    }, [tiers.length]) // Re-fetch when tiers change

    // Use backend stats if available, otherwise fall back to local count
    const clientCount = backendStats.customers?.total ?? tiers.filter(t => t.type === 'client').length
    const fournisseurCount = backendStats.suppliers?.total ?? tiers.filter(t => t.type === 'fournisseur').length
    const commercialCount = backendStats.agents?.total ?? tiers.filter(t => t.type === 'commercial').length
    const prospectCount = backendStats.prospects?.total ?? tiers.filter(t => t.type === 'prospect').length
    const activeCount = statsLoaded
        ? (backendStats.customers?.active ?? 0) + (backendStats.suppliers?.active ?? 0) + (backendStats.agents?.active ?? 0) + (backendStats.prospects?.active ?? 0)
        : tiers.filter(t => t.active).length
    const conversionsCount = backendStats.prospects?.conversions ?? 0

    const stats = [
        { label: 'Clients', value: clientCount, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
        { label: 'Fournisseurs', value: fournisseurCount, icon: Truck, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
        { label: 'Commerciaux', value: commercialCount, icon: Briefcase, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
        { label: 'Prospects', value: prospectCount, icon: UserPlus, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100' },
        { label: 'Conversions', value: conversionsCount, icon: ArrowRightLeft, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
        { label: 'Actifs', value: activeCount, icon: TrendingUp, color: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-100' },
    ]

    if (isLoading) {
        return (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="rounded-xl border border-gray-200 p-4 animate-pulse">
                        <div className="h-8 w-8 bg-gray-200 rounded-lg mb-3" />
                        <div className="h-6 w-12 bg-gray-200 rounded mb-1" />
                        <div className="h-4 w-16 bg-gray-100 rounded" />
                    </div>
                ))}
            </div>
        )
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((stat) => {
                const Icon = stat.icon
                return (
                    <div key={stat.label} className={`rounded-xl border ${stat.border} ${stat.bg} p-4 transition-all hover:shadow-md`}>
                        <div className={`h-9 w-9 rounded-lg bg-white flex items-center justify-center mb-3 shadow-sm`}>
                            <Icon className={`h-5 w-5 ${stat.color}`} />
                        </div>
                        <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                        {stat.label === 'Actifs' && statsLoaded && (
                            <p className="text-[10px] text-teal-500 mt-0.5">via backend</p>
                        )}
                    </div>
                )
            })}
        </div>
    )
}

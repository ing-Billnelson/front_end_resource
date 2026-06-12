"use client"

import { useEffect, useState } from "react"
import { useTiersStore } from "@/lib/tiers/store"
import { clientColumns } from "./columns"
import { TiersDataTable } from "@/components/tiers/ui/data-table"
import { CreateTierDialog } from "@/components/tiers/forms/create-tier-dialog"
import { TiersClient } from "@/types/tiers"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { exportClientsCsv } from "@/lib/tiers/export-csv"
import { TierImportDialog } from "@/components/tiers/TierImportDialog"
import { TierExportButton } from "@/components/tiers/TierExportButton"

const SECTORS = [
    { value: 'COMMERCE', label: 'Commerce' },
    { value: 'INDUSTRY', label: 'Industrie' },
    { value: 'IT', label: 'IT / Tech' },
    { value: 'FINANCE', label: 'Finance' },
    { value: 'HEALTH', label: 'Santé' },
]

const SEGMENTS = [
    { value: 'INDIVIDUAL', label: 'Particulier' },
    { value: 'COMPANY', label: 'Entreprise' },
    { value: 'RESELLER', label: 'Revendeur' },
]

export default function ClientsPage() {
    const { tiers, isLoading, fetchTiers } = useTiersStore()
    const [statusFilter, setStatusFilter] = useState<string>('all')
    const [sectorFilter, setSectorFilter] = useState<string>('all')
    const [segmentFilter, setSegmentFilter] = useState<string>('all')

    useEffect(() => {
        if (tiers.length === 0 && !isLoading) fetchTiers()
    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    const allClients = tiers.filter((t): t is TiersClient => t.type === 'client')
    const clients = allClients.filter(c => {
        if (statusFilter !== 'all' && String(c.active) !== statusFilter) return false
        if (sectorFilter !== 'all' && c.businessSector !== sectorFilter) return false
        if (segmentFilter !== 'all' && c.segment !== segmentFilter) return false
        return true
    })

    const hasFilters = statusFilter !== 'all' || sectorFilter !== 'all' || segmentFilter !== 'all'

    const toolbar = (
        <>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-9 w-36 text-sm">
                    <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Tous les statuts</SelectItem>
                    <SelectItem value="true">Actif</SelectItem>
                    <SelectItem value="false">Inactif</SelectItem>
                </SelectContent>
            </Select>
            <Select value={sectorFilter} onValueChange={setSectorFilter}>
                <SelectTrigger className="h-9 w-40 text-sm">
                    <SelectValue placeholder="Secteur" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Tous les secteurs</SelectItem>
                    {SECTORS.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
                </SelectContent>
            </Select>
            <Select value={segmentFilter} onValueChange={setSegmentFilter}>
                <SelectTrigger className="h-9 w-36 text-sm">
                    <SelectValue placeholder="Segment" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Tous segments</SelectItem>
                    {SEGMENTS.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
                </SelectContent>
            </Select>
            {hasFilters && (
                <Button variant="ghost" size="sm" className="h-9 text-gray-500"
                    onClick={() => { setStatusFilter('all'); setSectorFilter('all'); setSegmentFilter('all') }}>
                    <X className="h-3.5 w-3.5 mr-1" /> Effacer
                </Button>
            )}
        </>
    )

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Clients</h2>
                    <p className="text-sm text-gray-500">{allClients.length} client{allClients.length !== 1 ? 's' : ''} au total</p>
                </div>
                <div className="flex items-center gap-2">
                    <TierExportButton
                        type="CUSTOMER"
                        filteredCount={clients.length}
                        onExportFiltered={() => exportClientsCsv(clients)}
                    />
                    <TierImportDialog defaultType="CUSTOMER" />
                    <CreateTierDialog type="client" label="Nouveau Client" />
                </div>
            </div>
            <TiersDataTable
                columns={clientColumns}
                data={clients}
                searchPlaceholder="Rechercher par nom, email, téléphone ou code…"
                toolbar={toolbar}
            />
        </div>
    )
}

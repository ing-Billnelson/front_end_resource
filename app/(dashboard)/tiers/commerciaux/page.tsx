"use client"

import { useEffect, useState } from "react"
import { useTiersStore } from "@/lib/tiers/store"
import { TiersDataTable } from "@/components/tiers/ui/data-table"
import { CreateTierDialog } from "@/components/tiers/forms/create-tier-dialog"
import { TiersCommercial } from "@/types/tiers"
import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, Eye, Calendar, X, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { AuthedImage } from "@/components/ui/authed-image"
import { getTierLogoUrl } from "@/lib/tiers/display"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { exportCommerciauxCsv } from "@/lib/tiers/export-csv"
import { TierImportDialog } from "@/components/tiers/TierImportDialog"
import { TierExportButton } from "@/components/tiers/TierExportButton"

const typeColors: Record<string, string> = {
    INTERNAL: 'bg-green-100 text-green-800',
    EXTERNAL: 'bg-blue-100 text-blue-800',
    INDEPENDENT: 'bg-orange-100 text-orange-800',
}

const typeLabels: Record<string, string> = {
    INTERNAL: 'Interne',
    EXTERNAL: 'Externe',
    INDEPENDENT: 'Indépendant',
}

function CommercialActionCell({ c }: { c: TiersCommercial }) {
    const { openScheduler } = useTiersStore()
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0"><MoreHorizontal className="h-4 w-4" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href={`/tiers/commerciaux/${c.id}`} className="flex items-center cursor-pointer">
                        <Eye className="mr-2 h-4 w-4" /> Voir détails
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => openScheduler(c.id)} className="text-blue-600">
                    <Calendar className="mr-2 h-4 w-4" /> Planifier action
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const columns: ColumnDef<TiersCommercial>[] = [
    {
        accessorKey: "name", id: "name",
        header: "Commercial",
        cell: ({ row }) => {
            const c = row.original
            return (
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full overflow-hidden bg-green-100 flex items-center justify-center flex-shrink-0">
                        <AuthedImage
                            src={getTierLogoUrl(c)}
                            alt={c.name}
                            className="h-full w-full object-cover"
                            fallback={<span className="text-green-800 font-semibold text-sm leading-none">{c.name.charAt(0)}</span>}
                        />
                    </div>
                    <div>
                        <Link href={`/tiers/commerciaux/${c.id}`} className="font-medium hover:text-blue-600 hover:underline text-sm">{c.name}</Link>
                        <p className="text-xs text-gray-400">{c.matricule}</p>
                    </div>
                </div>
            )
        },
    },
    {
        accessorKey: "code",
        header: "Code",
        cell: ({ row }) => {
            const code = row.original.code
            return code
                ? <span className="font-mono text-xs text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">{code}</span>
                : <span className="text-gray-300 text-xs">—</span>
        },
    },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "phoneNumber", header: "Téléphone" },
    { accessorKey: "city", header: "Ville" },
    {
        accessorKey: "agentType", header: "Type", cell: ({ row }) => {
            const t = row.original.agentType
            return t ? <Badge className={typeColors[t] || 'bg-gray-100 text-gray-800'}>{typeLabels[t] || t}</Badge> : null
        }
    },
    { accessorKey: "commission", header: "Commission (%)", cell: ({ row }) => row.original.commission ? `${row.original.commission}%` : '-' },
    { id: "actions", cell: ({ row }) => <CommercialActionCell c={row.original} /> },
]

export default function CommerciauxPage() {
    const { tiers, isLoading, fetchTiers } = useTiersStore()
    const [statusFilter, setStatusFilter] = useState<string>('all')
    const [agentTypeFilter, setAgentTypeFilter] = useState<string>('all')

    useEffect(() => {
        if (tiers.length === 0 && !isLoading) fetchTiers()
    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    const allCommerciaux = tiers.filter((t): t is TiersCommercial => t.type === 'commercial')
    const commerciaux = allCommerciaux.filter(c => {
        if (statusFilter !== 'all' && String(c.active) !== statusFilter) return false
        if (agentTypeFilter !== 'all' && c.agentType !== agentTypeFilter) return false
        return true
    })

    const hasFilters = statusFilter !== 'all' || agentTypeFilter !== 'all'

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
            <Select value={agentTypeFilter} onValueChange={setAgentTypeFilter}>
                <SelectTrigger className="h-9 w-40 text-sm">
                    <SelectValue placeholder="Type d'agent" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Tous types</SelectItem>
                    <SelectItem value="INTERNAL">Interne</SelectItem>
                    <SelectItem value="EXTERNAL">Externe</SelectItem>
                    <SelectItem value="INDEPENDENT">Indépendant</SelectItem>
                </SelectContent>
            </Select>
            {hasFilters && (
                <Button variant="ghost" size="sm" className="h-9 text-gray-500"
                    onClick={() => { setStatusFilter('all'); setAgentTypeFilter('all') }}>
                    <X className="h-3.5 w-3.5 mr-1" /> Effacer
                </Button>
            )}
        </>
    )

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Commerciaux</h2>
                    <p className="text-sm text-gray-500">{allCommerciaux.length} commercial{allCommerciaux.length !== 1 ? 'x' : ''} au total</p>
                </div>
                <div className="flex items-center gap-2">
                    <TierExportButton
                        type="SALESAGENT"
                        filteredCount={commerciaux.length}
                        onExportFiltered={() => exportCommerciauxCsv(commerciaux)}
                    />
                    <TierImportDialog defaultType="SALESAGENT" />
                    <CreateTierDialog type="commercial" label="Nouveau Commercial" />
                </div>
            </div>
            <TiersDataTable columns={columns} data={commerciaux} searchPlaceholder="Rechercher par nom, email, téléphone ou code…" toolbar={toolbar} />
        </div>
    )
}

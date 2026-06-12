"use client"

import { useEffect, useState } from "react"
import { useTiersStore } from "@/lib/tiers/store"
import { TiersDataTable } from "@/components/tiers/ui/data-table"
import { CreateTierDialog } from "@/components/tiers/forms/create-tier-dialog"
import { TiersProspect } from "@/types/tiers"
import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, Eye, Calendar, X, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { AuthedImage } from "@/components/ui/authed-image"
import { getTierLogoUrl } from "@/lib/tiers/display"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { exportProspectsCsv } from "@/lib/tiers/export-csv"
import { TierImportDialog } from "@/components/tiers/TierImportDialog"
import { TierExportButton } from "@/components/tiers/TierExportButton"

const potentielColors: Record<string, string> = {
    LOW: 'bg-gray-100 text-gray-800',
    MEDIUM: 'bg-yellow-100 text-yellow-800',
    HIGH: 'bg-orange-100 text-orange-800',
    STRATEGIC: 'bg-red-100 text-red-800',
}

const potentielLabels: Record<string, string> = {
    LOW: 'Faible',
    MEDIUM: 'Moyen',
    HIGH: 'Élevé',
    STRATEGIC: 'Stratégique',
}

function ProspectActionCell({ p }: { p: TiersProspect }) {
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
                    <Link href={`/tiers/prospects/${p.id}`} className="flex items-center cursor-pointer">
                        <Eye className="mr-2 h-4 w-4" /> Voir détails
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => openScheduler(p.id)} className="text-blue-600">
                    <Calendar className="mr-2 h-4 w-4" /> Planifier action
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const columns: ColumnDef<TiersProspect>[] = [
    {
        accessorKey: "name", id: "name",
        header: "Prospect",
        cell: ({ row }) => {
            const p = row.original
            return (
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full overflow-hidden bg-orange-100 flex items-center justify-center flex-shrink-0">
                        <AuthedImage
                            src={getTierLogoUrl(p)}
                            alt={p.name}
                            className="h-full w-full object-cover"
                            fallback={<span className="text-orange-800 font-semibold text-sm leading-none">{p.name.charAt(0)}</span>}
                        />
                    </div>
                    <div>
                        <Link href={`/tiers/prospects/${p.id}`} className="font-medium hover:text-blue-600 hover:underline text-sm">{p.name}</Link>
                        <p className="text-xs text-gray-400">{p.contact}</p>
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
        accessorKey: "potential", header: "Potentiel", cell: ({ row }) => {
            const p = row.original.potential
            return p ? <Badge className={potentielColors[p] || 'bg-gray-100 text-gray-800'}>{potentielLabels[p] || p}</Badge> : null
        }
    },
    {
        accessorKey: "probability", header: "Probabilité", cell: ({ row }) => {
            const prob = row.original.probability
            if (!prob) return null
            return <div className="flex items-center gap-2 min-w-[80px]"><Progress value={prob} className="h-2" /><span className="text-xs text-gray-500">{prob}%</span></div>
        }
    },
    { id: "actions", cell: ({ row }) => <ProspectActionCell p={row.original} /> },
]

export default function ProspectsPage() {
    const { tiers, isLoading, fetchTiers } = useTiersStore()
    const [potentialFilter, setPotentialFilter] = useState<string>('all')
    const [sourceFilter, setSourceFilter] = useState<string>('all')

    useEffect(() => {
        if (tiers.length === 0 && !isLoading) fetchTiers()
    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    const allProspects = tiers.filter((t): t is TiersProspect => t.type === 'prospect')
    const prospects = allProspects.filter(p => {
        if (potentialFilter !== 'all' && p.potential !== potentialFilter) return false
        if (sourceFilter !== 'all' && p.source !== sourceFilter) return false
        return true
    })

    const hasFilters = potentialFilter !== 'all' || sourceFilter !== 'all'

    const toolbar = (
        <>
            <Select value={potentialFilter} onValueChange={setPotentialFilter}>
                <SelectTrigger className="h-9 w-36 text-sm">
                    <SelectValue placeholder="Potentiel" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Tous niveaux</SelectItem>
                    <SelectItem value="LOW">Faible</SelectItem>
                    <SelectItem value="MEDIUM">Moyen</SelectItem>
                    <SelectItem value="HIGH">Élevé</SelectItem>
                    <SelectItem value="STRATEGIC">Stratégique</SelectItem>
                </SelectContent>
            </Select>
            <Select value={sourceFilter} onValueChange={setSourceFilter}>
                <SelectTrigger className="h-9 w-44 text-sm">
                    <SelectValue placeholder="Source" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Toutes sources</SelectItem>
                    <SelectItem value="WEBSITE">Site Web</SelectItem>
                    <SelectItem value="SOCIAL_NETWORK">Réseaux Sociaux</SelectItem>
                    <SelectItem value="EVENT">Salon / Événement</SelectItem>
                    <SelectItem value="RECOMMENDATION">Recommandation</SelectItem>
                </SelectContent>
            </Select>
            {hasFilters && (
                <Button variant="ghost" size="sm" className="h-9 text-gray-500"
                    onClick={() => { setPotentialFilter('all'); setSourceFilter('all') }}>
                    <X className="h-3.5 w-3.5 mr-1" /> Effacer
                </Button>
            )}
        </>
    )

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Prospects</h2>
                    <p className="text-sm text-gray-500">{allProspects.length} prospect{allProspects.length !== 1 ? 's' : ''} au total</p>
                </div>
                <div className="flex items-center gap-2">
                    <TierExportButton
                        type="PROSPECT"
                        filteredCount={prospects.length}
                        onExportFiltered={() => exportProspectsCsv(prospects)}
                    />
                    <TierImportDialog defaultType="PROSPECT" />
                    <CreateTierDialog type="prospect" label="Nouveau Prospect" />
                </div>
            </div>
            <TiersDataTable columns={columns} data={prospects} searchPlaceholder="Rechercher par nom, email, téléphone ou code…" toolbar={toolbar} />
        </div>
    )
}

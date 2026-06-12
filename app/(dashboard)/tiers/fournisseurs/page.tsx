"use client"

import { useEffect, useState } from "react"
import { useTiersStore } from "@/lib/tiers/store"
import { TiersDataTable } from "@/components/tiers/ui/data-table"
import { CreateTierDialog } from "@/components/tiers/forms/create-tier-dialog"
import { TiersFournisseur } from "@/types/tiers"
import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, ArrowUpDown, Eye, Ban, CheckCircle, Calendar, X, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { AuthedImage } from "@/components/ui/authed-image"
import { getTierLogoUrl } from "@/lib/tiers/display"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { exportFournisseursCsv } from "@/lib/tiers/export-csv"
import { TierImportDialog } from "@/components/tiers/TierImportDialog"
import { TierExportButton } from "@/components/tiers/TierExportButton"

function FournisseurActionCell({ f }: { f: TiersFournisseur }) {
    const { updateTier, openScheduler, fetchTiers } = useTiersStore()
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0"><MoreHorizontal className="h-4 w-4" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href={`/tiers/fournisseurs/${f.id}`} className="flex items-center cursor-pointer">
                        <Eye className="mr-2 h-4 w-4" /> Voir détails
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => openScheduler(f.id)} className="text-blue-600">
                    <Calendar className="mr-2 h-4 w-4" /> Planifier action
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {f.active ? (
                    <DropdownMenuItem className="text-red-600 cursor-pointer" onClick={() => updateTier(f.id, { active: false }).then(() => fetchTiers())}>
                        <Ban className="mr-2 h-4 w-4" /> Désactiver
                    </DropdownMenuItem>
                ) : (
                    <DropdownMenuItem className="text-green-600 cursor-pointer" onClick={() => updateTier(f.id, { active: true }).then(() => fetchTiers())}>
                        <CheckCircle className="mr-2 h-4 w-4" /> Activer
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const columns: ColumnDef<TiersFournisseur>[] = [
    {
        accessorKey: "name", id: "name",
        header: ({ column }) => <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>Fournisseur <ArrowUpDown className="ml-2 h-4 w-4" /></Button>,
        cell: ({ row }) => {
            const f = row.original
            return (
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full overflow-hidden bg-purple-100 flex items-center justify-center flex-shrink-0">
                        <AuthedImage
                            src={getTierLogoUrl(f)}
                            alt={f.name}
                            className="h-full w-full object-cover"
                            fallback={<span className="text-purple-800 font-semibold text-sm leading-none">{f.name.charAt(0)}</span>}
                        />
                    </div>
                    <div>
                        <Link href={`/tiers/fournisseurs/${f.id}`} className="font-medium hover:text-blue-600 hover:underline text-sm">{f.name}</Link>
                        {!f.active && <Badge variant="destructive" className="w-fit text-[10px] h-4 px-1 ml-1">Inactif</Badge>}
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
    { accessorKey: "paymentMode", header: "Mode de paiement" },
    { id: "actions", cell: ({ row }) => <FournisseurActionCell f={row.original} /> },
]

const PAYMENT_MODES = [
    { value: 'TRANSFER', label: 'Virement' },
    { value: 'CHECK', label: 'Chèque' },
    { value: 'CASH', label: 'Espèces' },
    { value: 'MOBILE_MONEY', label: 'Mobile Money' },
]

export default function FournisseursPage() {
    const { tiers, isLoading, fetchTiers } = useTiersStore()
    const [statusFilter, setStatusFilter] = useState<string>('all')
    const [paymentFilter, setPaymentFilter] = useState<string>('all')

    useEffect(() => {
        if (tiers.length === 0 && !isLoading) fetchTiers()
    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    const allFournisseurs = tiers.filter((t): t is TiersFournisseur => t.type === 'fournisseur')
    const fournisseurs = allFournisseurs.filter(f => {
        if (statusFilter !== 'all' && String(f.active) !== statusFilter) return false
        if (paymentFilter !== 'all' && f.paymentMode !== paymentFilter) return false
        return true
    })

    const hasFilters = statusFilter !== 'all' || paymentFilter !== 'all'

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
            <Select value={paymentFilter} onValueChange={setPaymentFilter}>
                <SelectTrigger className="h-9 w-44 text-sm">
                    <SelectValue placeholder="Mode de paiement" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Tous modes</SelectItem>
                    {PAYMENT_MODES.map(m => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}
                </SelectContent>
            </Select>
            {hasFilters && (
                <Button variant="ghost" size="sm" className="h-9 text-gray-500"
                    onClick={() => { setStatusFilter('all'); setPaymentFilter('all') }}>
                    <X className="h-3.5 w-3.5 mr-1" /> Effacer
                </Button>
            )}
        </>
    )

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Fournisseurs</h2>
                    <p className="text-sm text-gray-500">{allFournisseurs.length} fournisseur{allFournisseurs.length !== 1 ? 's' : ''} au total</p>
                </div>
                <div className="flex items-center gap-2">
                    <TierExportButton
                        type="SUPPLIER"
                        filteredCount={fournisseurs.length}
                        onExportFiltered={() => exportFournisseursCsv(fournisseurs)}
                    />
                    <TierImportDialog defaultType="SUPPLIER" />
                    <CreateTierDialog type="fournisseur" label="Nouveau Fournisseur" />
                </div>
            </div>
            <TiersDataTable columns={columns} data={fournisseurs} searchPlaceholder="Rechercher par nom, email, téléphone ou code…" toolbar={toolbar} />
        </div>
    )
}

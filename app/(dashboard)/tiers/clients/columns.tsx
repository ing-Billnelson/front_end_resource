"use client"

import { ColumnDef } from "@tanstack/react-table"
import { TiersClient } from "@/types/tiers"
import { MoreHorizontal, ArrowUpDown, Eye, Ban, CheckCircle, Calendar, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { AuthedImage } from "@/components/ui/authed-image"
import { getTierLogoUrl } from "@/lib/tiers/display"
import { useTiersStore } from "@/lib/tiers/store"
import { toast } from "sonner"
import { useConfirm } from "@/hooks/use-confirm"

const ActionCell = ({ client }: { client: TiersClient }) => {
    const { updateTier, openScheduler, deleteTier, fetchTiers } = useTiersStore()
    const { ConfirmDialog, confirm } = useConfirm()

    const handleDelete = async () => {
        if (!(await confirm('Êtes-vous sûr de vouloir supprimer définitivement ce client ? Cette action est irréversible.'))) return
        try {
            await deleteTier(client.id, 'client')
            fetchTiers()
            toast.success('Client supprimé avec succès')
        } catch {
            toast.error('Erreur lors de la suppression du client')
        }
    }

    return (
        <>
            <ConfirmDialog />
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href={`/tiers/clients/${client.id}`} className="flex items-center cursor-pointer">
                        <Eye className="mr-2 h-4 w-4" /> Voir détails
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => openScheduler(client.id)} className="text-blue-600">
                    <Calendar className="mr-2 h-4 w-4" /> Planifier action
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {client.active ? (
                    <DropdownMenuItem className="text-red-600 cursor-pointer" onClick={() => updateTier(client.id, { active: false }).then(() => fetchTiers())}>
                        <Ban className="mr-2 h-4 w-4" /> Désactiver
                    </DropdownMenuItem>
                ) : (
                    <DropdownMenuItem className="text-green-600 cursor-pointer" onClick={() => updateTier(client.id, { active: true }).then(() => fetchTiers())}>
                        <CheckCircle className="mr-2 h-4 w-4" /> Activer
                    </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-700 cursor-pointer focus:text-red-700 focus:bg-red-50" onClick={handleDelete}>
                    <Trash2 className="mr-2 h-4 w-4" /> Supprimer
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        </>
    )
}

const segmentColors: Record<string, string> = {
    COMPANY: 'bg-blue-100 text-blue-800',
    RESELLER: 'bg-purple-100 text-purple-800',
    INDIVIDUAL: 'bg-gray-100 text-gray-800',
}

const segmentLabels: Record<string, string> = {
    COMPANY: 'Entreprise',
    RESELLER: 'Revendeur',
    INDIVIDUAL: 'Particulier',
}

export const clientColumns: ColumnDef<TiersClient>[] = [
    {
        accessorKey: "name",
        id: "name",
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                Client <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const client = row.original
            return (
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full overflow-hidden bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <AuthedImage
                            src={getTierLogoUrl(client)}
                            alt={client.name}
                            className="h-full w-full object-cover"
                            fallback={<span className="text-blue-800 font-semibold text-sm leading-none">{client.name.charAt(0)}</span>}
                        />
                    </div>
                    <div className="flex flex-col">
                        <Link href={`/tiers/clients/${client.id}`} className="font-medium hover:text-blue-600 hover:underline text-sm">{client.name}</Link>
                        {!client.active && <Badge variant="destructive" className="w-fit text-[10px] h-4 px-1">Inactif</Badge>}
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
        accessorKey: "segment",
        header: "Segment",
        cell: ({ row }) => {
            const seg = row.original.segment
            if (!seg) return null
            return <Badge className={segmentColors[seg] || 'bg-gray-100 text-gray-800'}>{segmentLabels[seg] || seg}</Badge>
        },
    },
    { id: "actions", enableHiding: false, cell: ({ row }) => <ActionCell client={row.original} /> },
]

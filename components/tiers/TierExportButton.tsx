"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Download, ChevronDown, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { TierExportService } from "@/lib/services/TierExportService"
import type { TierImportType } from "@/lib/services/TierImportService"

interface TierExportButtonProps {
    type: TierImportType
    /** Export local de la vue filtrée (secours). */
    onExportFiltered?: () => void
    filteredCount?: number
}

export function TierExportButton({ type, onExportFiltered, filteredCount = 0 }: TierExportButtonProps) {
    const [isExporting, setIsExporting] = useState(false)

    const handleServerExport = async () => {
        setIsExporting(true)
        try {
            await TierExportService.downloadExport(type)
            toast.success("Export CSV téléchargé.")
        } catch (err: any) {
            toast.error(err?.message || "Impossible d'exporter depuis le serveur.")
        } finally {
            setIsExporting(false)
        }
    }

    if (!onExportFiltered) {
        return (
            <Button variant="outline" size="sm" disabled={isExporting} onClick={handleServerExport}>
                {isExporting
                    ? <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                    : <Download className="h-4 w-4 mr-1" />}
                Exporter
            </Button>
        )
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" disabled={isExporting}>
                    {isExporting
                        ? <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                        : <Download className="h-4 w-4 mr-1" />}
                    Exporter
                    <ChevronDown className="h-3.5 w-3.5 ml-1 opacity-60" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleServerExport}>
                    Tous les tiers (serveur)
                </DropdownMenuItem>
                <DropdownMenuItem
                    disabled={filteredCount === 0}
                    onClick={onExportFiltered}
                >
                    Vue filtrée ({filteredCount})
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

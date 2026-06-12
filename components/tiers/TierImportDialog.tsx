"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Upload, FileSpreadsheet, CheckCircle2, AlertCircle, Loader2, Download } from "lucide-react"
import {
    TierImportService,
    TierImportType,
    TierImportResult,
} from "@/lib/services/TierImportService"
import { resolveOrganizationId } from "@/lib/auth/resolve-org"
import { parseSubscriptionError } from "@/lib/subscription-error"
import { subscribeDefaultOrganizationServices } from "@/lib/services/OrganizationServicesSetup"

const TYPE_LABELS: Record<TierImportType, string> = {
    CUSTOMER: 'Clients',
    SUPPLIER: 'Fournisseurs',
    PROSPECT: 'Prospects',
    SALESAGENT: 'Commerciaux',
}

interface TierImportDialogProps {
    defaultType?: TierImportType
}

export function TierImportDialog({ defaultType = 'CUSTOMER' }: TierImportDialogProps) {
    const fetchTiers = useTiersStore((s) => s.fetchTiers)
    const [open, setOpen] = useState(false)
    const [type, setType] = useState<TierImportType>(defaultType)
    const [file, setFile] = useState<File | null>(null)
    const [isImporting, setIsImporting] = useState(false)
    const [result, setResult] = useState<TierImportResult | null>(null)
    const [error, setError] = useState<string | null>(null)
    const fileRef = useRef<HTMLInputElement>(null)
    const abortRef = useRef<AbortController | null>(null)

    const resetImportState = () => {
        abortRef.current?.abort()
        abortRef.current = null
        setIsImporting(false)
        setFile(null)
        setResult(null)
        setError(null)
        if (fileRef.current) fileRef.current.value = ''
    }

    const handleClose = () => {
        resetImportState()
        setOpen(false)
    }

    const handleCancelImport = () => {
        abortRef.current?.abort()
        abortRef.current = null
        setIsImporting(false)
        setError("Import annulé.")
    }

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0]
        if (!f) return
        const ext = f.name.split('.').pop()?.toLowerCase()
        if (!['csv', 'xlsx', 'xls'].includes(ext || '')) {
            setError('Format non supporté. Utilisez CSV ou XLSX.')
            return
        }
        setFile(f)
        setError(null)
        setResult(null)
    }

    const handleImport = async () => {
        if (!file || isImporting) return

        abortRef.current?.abort()
        const controller = new AbortController()
        abortRef.current = controller

        setIsImporting(true)
        setError(null)
        setResult(null)
        try {
            const res = await TierImportService.importFile(file, type, controller.signal)
            setResult(res)
            if (res.created > 0) {
                void fetchTiers().catch((err) => console.warn("fetchTiers after import:", err))
                toast.success(`${res.created} tier${res.created > 1 ? "s" : ""} importé${res.created > 1 ? "s" : ""}.`)
            } else if (res.failed > 0) {
                toast.warning("Import terminé avec des erreurs — consultez le détail ci-dessous.")
            }
        } catch (err: any) {
            if (controller.signal.aborted) {
                setError("Import annulé.")
            } else {
                const sub = parseSubscriptionError(err)
                if (sub.isSubscriptionError) {
                    try {
                        const organizationId = await resolveOrganizationId()
                        if (organizationId) {
                            await subscribeDefaultOrganizationServices(organizationId)
                            setError("Le service CRM vient d'être activé. Cliquez à nouveau sur « Importer ».")
                            toast.success("Services activés — vous pouvez relancer l'import.")
                            return
                        }
                    } catch {
                        /* fallback */
                    }
                }
                if (err?.name === "FetchTimeoutError" || /expiré|too long|timeout/i.test(err?.message ?? "")) {
                    setError(
                        "Le backend ne répond pas à l'import. Redémarrez-le avec scripts/restart-local-backend.sh puis réessayez.",
                    )
                } else {
                    setError(err?.message || "Erreur lors de l'import")
                }
            }
        } finally {
            if (abortRef.current === controller) {
                abortRef.current = null
            }
            setIsImporting(false)
        }
    }

    return (
        <>
            <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
                <FileSpreadsheet className="h-4 w-4 mr-1.5" />
                Import CSV/XLSX
            </Button>

            <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose() }}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <FileSpreadsheet className="h-5 w-5 text-blue-600" />
                            Import en masse — Tiers
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4 py-2">
                        <div>
                            <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                                Type de tiers à importer
                            </label>
                            <Select
                                value={type}
                                onValueChange={(v) => setType(v as TierImportType)}
                                disabled={isImporting}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {(Object.keys(TYPE_LABELS) as TierImportType[]).map(t => (
                                        <SelectItem key={t} value={t}>{TYPE_LABELS[t]}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex items-center justify-between rounded-lg bg-gray-50 border border-gray-200 p-3">
                            <div>
                                <p className="text-xs font-medium text-gray-700">Télécharger le modèle</p>
                                <p className="text-xs text-gray-400">Fichier CSV avec les colonnes requises</p>
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={isImporting}
                                onClick={async () => {
                                    setError(null)
                                    try {
                                        await TierImportService.downloadTemplate(type)
                                    } catch (err: any) {
                                        setError(err?.message || 'Impossible de télécharger le modèle.')
                                    }
                                }}
                                className="text-xs"
                            >
                                <Download className="h-3.5 w-3.5 mr-1" />
                                Modèle CSV
                            </Button>
                        </div>

                        <div>
                            <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                                Fichier CSV ou XLSX (max 10 Mo)
                            </label>
                            <div
                                className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                                    isImporting
                                        ? 'border-blue-300 bg-blue-50 cursor-not-allowed opacity-80'
                                        : file
                                            ? 'border-green-400 bg-green-50 cursor-pointer'
                                            : 'border-gray-300 hover:border-blue-400 bg-gray-50 cursor-pointer'
                                }`}
                                onClick={() => { if (!isImporting) fileRef.current?.click() }}
                            >
                                {isImporting ? (
                                    <div className="space-y-2">
                                        <Loader2 className="h-7 w-7 text-blue-500 mx-auto animate-spin" />
                                        <p className="text-sm text-blue-700 font-medium">Import en cours…</p>
                                        <p className="text-xs text-gray-500">Vous pouvez annuler à tout moment.</p>
                                    </div>
                                ) : file ? (
                                    <div className="space-y-1">
                                        <CheckCircle2 className="h-6 w-6 text-green-500 mx-auto" />
                                        <p className="text-sm font-medium text-green-700">{file.name}</p>
                                        <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(0)} Ko</p>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        <Upload className="h-7 w-7 text-gray-300 mx-auto" />
                                        <p className="text-sm text-gray-500">
                                            Cliquez pour sélectionner votre fichier
                                        </p>
                                        <p className="text-xs text-gray-400">.csv, .xlsx, .xls acceptés</p>
                                    </div>
                                )}
                            </div>
                            <input
                                ref={fileRef}
                                type="file"
                                accept=".csv,.xlsx,.xls"
                                className="hidden"
                                disabled={isImporting}
                                onChange={handleFileSelect}
                            />
                        </div>

                        {error && (
                            <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 p-3">
                                <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                                <p className="text-xs text-red-700">{error}</p>
                            </div>
                        )}

                        {result && (
                            <div className="rounded-lg border border-gray-200 bg-white p-4 space-y-3">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                                    <p className="text-sm font-semibold text-gray-800">Import terminé</p>
                                </div>
                                <div className="grid grid-cols-3 gap-2 text-center">
                                    <div className="rounded-md bg-gray-50 p-2">
                                        <p className="text-lg font-bold text-gray-900">{result.total}</p>
                                        <p className="text-[10px] text-gray-500">Total</p>
                                    </div>
                                    <div className="rounded-md bg-green-50 p-2">
                                        <p className="text-lg font-bold text-green-700">{result.created}</p>
                                        <p className="text-[10px] text-gray-500">Créés</p>
                                    </div>
                                    <div className={`rounded-md p-2 ${result.failed > 0 ? 'bg-red-50' : 'bg-gray-50'}`}>
                                        <p className={`text-lg font-bold ${result.failed > 0 ? 'text-red-600' : 'text-gray-900'}`}>
                                            {result.failed}
                                        </p>
                                        <p className="text-[10px] text-gray-500">Erreurs</p>
                                    </div>
                                </div>
                                {result.errors.length > 0 && (
                                    <div className="space-y-1 max-h-40 overflow-y-auto">
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="text-xs font-medium text-red-600">Détail des erreurs :</p>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                className="h-7 text-xs text-red-700"
                                                onClick={() => TierImportService.exportErrorsCsv(result, type)}
                                            >
                                                <Download className="h-3 w-3 mr-1" />
                                                Exporter les erreurs
                                            </Button>
                                        </div>
                                        {result.errors.map((err, i) => (
                                            <div key={i} className="flex items-start gap-2 text-xs text-red-700 bg-red-50 rounded p-1.5">
                                                <Badge className="bg-red-100 text-red-700 text-[9px] shrink-0">
                                                    L.{err.row}
                                                </Badge>
                                                <span>{err.field ? `[${err.field}] ` : ''}{err.message}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="flex justify-end gap-2 pt-1 border-t border-gray-100">
                            {isImporting ? (
                                <Button variant="outline" onClick={handleCancelImport}>
                                    Annuler l'import
                                </Button>
                            ) : (
                                <Button variant="outline" onClick={handleClose}>
                                    {result ? 'Fermer' : 'Annuler'}
                                </Button>
                            )}
                            {!result && !isImporting && (
                                <Button
                                    className="bg-blue-600 hover:bg-blue-700 text-white"
                                    disabled={!file}
                                    onClick={handleImport}
                                >
                                    <Upload className="h-4 w-4 mr-2" />
                                    Importer
                                </Button>
                            )}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    )
}

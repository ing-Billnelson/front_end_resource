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
import { useTiersStore } from "@/lib/tiers/store"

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

    const handleClose = () => {
        setOpen(false)
        setFile(null)
        setResult(null)
        setError(null)
        if (fileRef.current) fileRef.current.value = ''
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
        if (!file) return
        setIsImporting(true)
        setError(null)
        setResult(null)
        try {
            const res = await TierImportService.importFile(file, type)
            setResult(res)
            if (res.created > 0) fetchTiers()
        } catch (err: any) {
            setError(err?.message || 'Erreur lors de l\'import')
        } finally {
            setIsImporting(false)
        }
    }

    return (
        <>
            <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
                <FileSpreadsheet className="h-4 w-4 mr-1.5" />
                Import CSV/XLSX
            </Button>

            <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <FileSpreadsheet className="h-5 w-5 text-blue-600" />
                            Import en masse — Tiers
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4 py-2">
                        {/* Type selector */}
                        <div>
                            <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                                Type de tiers à importer
                            </label>
                            <Select value={type} onValueChange={(v) => setType(v as TierImportType)}>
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

                        {/* Template download */}
                        <div className="flex items-center justify-between rounded-lg bg-gray-50 border border-gray-200 p-3">
                            <div>
                                <p className="text-xs font-medium text-gray-700">Télécharger le modèle</p>
                                <p className="text-xs text-gray-400">Fichier CSV avec les colonnes requises</p>
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => TierImportService.downloadTemplate(type)}
                                className="text-xs"
                            >
                                <Download className="h-3.5 w-3.5 mr-1" />
                                Modèle CSV
                            </Button>
                        </div>

                        {/* File drop zone */}
                        <div>
                            <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                                Fichier CSV ou XLSX (max 10 Mo)
                            </label>
                            <div
                                className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                                    file ? 'border-green-400 bg-green-50' : 'border-gray-300 hover:border-blue-400 bg-gray-50'
                                }`}
                                onClick={() => fileRef.current?.click()}
                            >
                                {file ? (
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
                                onChange={handleFileSelect}
                            />
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 p-3">
                                <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                                <p className="text-xs text-red-700">{error}</p>
                            </div>
                        )}

                        {/* Import Result */}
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
                                        <p className="text-xs font-medium text-red-600">Détail des erreurs :</p>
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

                        {/* Actions */}
                        <div className="flex justify-end gap-2 pt-1 border-t border-gray-100">
                            <Button variant="outline" onClick={handleClose}>
                                {result ? 'Fermer' : 'Annuler'}
                            </Button>
                            {!result && (
                                <Button
                                    className="bg-blue-600 hover:bg-blue-700 text-white"
                                    disabled={!file || isImporting}
                                    onClick={handleImport}
                                >
                                    {isImporting
                                        ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Import en cours…</>
                                        : <><Upload className="h-4 w-4 mr-2" />Importer</>}
                                </Button>
                            )}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    )
}

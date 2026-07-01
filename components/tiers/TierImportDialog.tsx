"use client"

import { useState, useRef, useCallback } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
    Upload, FileSpreadsheet, CheckCircle2, AlertCircle, Loader2,
    Download, X, Users, Truck, TrendingUp, UserCheck, FileText,
} from "lucide-react"
import { TierImportService, type TierImportType, type TierImportResult } from "@/lib/services/TierImportService"
import { useTiersStore } from "@/lib/tiers/store"
import { resolveOrganizationId } from "@/lib/auth/resolve-org"
import { parseSubscriptionError } from "@/lib/subscription-error"
import { subscribeDefaultOrganizationServices } from "@/lib/services/OrganizationServicesSetup"

// ─── Type config ──────────────────────────────────────────────────────────────
const TYPE_CONFIG: Record<TierImportType, {
    label: string
    icon: React.ElementType
    color: string          // active chip bg
    textColor: string      // active chip text
    lightBg: string        // file zone tint when selected
}> = {
    CUSTOMER:   { label: "Clients",      icon: Users,      color: "bg-[#e8f0fe]", textColor: "text-[#1a73e8]", lightBg: "bg-[#f8fbff]" },
    SUPPLIER:   { label: "Fournisseurs", icon: Truck,      color: "bg-[#e6f4ea]", textColor: "text-[#1e8e3e]", lightBg: "bg-[#f6faf6]" },
    PROSPECT:   { label: "Prospects",    icon: TrendingUp, color: "bg-[#fce8e6]", textColor: "text-[#d93025]", lightBg: "bg-[#fff8f7]" },
    SALESAGENT: { label: "Commerciaux",  icon: UserCheck,  color: "bg-[#f3e8fd]", textColor: "text-[#7627bb]", lightBg: "bg-[#fdf8ff]" },
}

const TYPES = Object.keys(TYPE_CONFIG) as TierImportType[]

interface TierImportDialogProps {
    defaultType?: TierImportType
}

export function TierImportDialog({ defaultType = "CUSTOMER" }: TierImportDialogProps) {
    const fetchTiers = useTiersStore((s) => s.fetchTiers)
    const [open, setOpen] = useState(false)
    const [type, setType] = useState<TierImportType>(defaultType)
    const [file, setFile] = useState<File | null>(null)
    const [dragging, setDragging] = useState(false)
    const [isImporting, setIsImporting] = useState(false)
    const [progress, setProgress] = useState(0) // 0-100 simulated
    const [result, setResult] = useState<TierImportResult | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [showAllErrors, setShowAllErrors] = useState(false)
    const fileRef = useRef<HTMLInputElement>(null)
    const abortRef = useRef<AbortController | null>(null)
    const progressRef = useRef<ReturnType<typeof setInterval> | null>(null)

    const cfg = TYPE_CONFIG[type]

    // ── Progress simulation ──────────────────────────────────────────────────
    const startProgress = () => {
        setProgress(0)
        let p = 0
        progressRef.current = setInterval(() => {
            // Ease toward 85% then stall, waiting for real response
            p = p < 85 ? p + Math.random() * 4 : p + 0.1
            if (p >= 85) p = 85
            setProgress(Math.min(p, 85))
        }, 300)
    }
    const finishProgress = () => {
        if (progressRef.current) clearInterval(progressRef.current)
        setProgress(100)
    }
    const resetProgress = () => {
        if (progressRef.current) clearInterval(progressRef.current)
        setProgress(0)
    }

    // ── Reset ────────────────────────────────────────────────────────────────
    const resetAll = () => {
        abortRef.current?.abort()
        abortRef.current = null
        resetProgress()
        setIsImporting(false)
        setFile(null)
        setResult(null)
        setError(null)
        setShowAllErrors(false)
        if (fileRef.current) fileRef.current.value = ""
    }

    const handleClose = () => {
        resetAll()
        setOpen(false)
    }

    // ── File selection ───────────────────────────────────────────────────────
    const acceptFile = (f: File) => {
        const ext = f.name.split(".").pop()?.toLowerCase()
        if (!["csv", "xlsx", "xls"].includes(ext || "")) {
            setError("Format non supporté. Utilisez .csv ou .xlsx")
            return
        }
        if (f.size > 10 * 1024 * 1024) {
            setError("Fichier trop volumineux (max 10 Mo).")
            return
        }
        setFile(f)
        setError(null)
        setResult(null)
    }

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0]
        if (f) acceptFile(f)
    }

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setDragging(false)
        const f = e.dataTransfer.files?.[0]
        if (f) acceptFile(f)
    }, [])

    // ── Import ───────────────────────────────────────────────────────────────
    const handleImport = async () => {
        if (!file || isImporting) return
        abortRef.current?.abort()
        const controller = new AbortController()
        abortRef.current = controller

        setIsImporting(true)
        setError(null)
        setResult(null)
        startProgress()

        try {
            const res = await TierImportService.importFile(file, type, controller.signal)
            finishProgress()
            setResult(res)

            if (res.created > 0) {
                void fetchTiers().catch(() => {})
                toast.success(
                    `${res.created} ${cfg.label.toLowerCase().slice(0, -1)}${res.created > 1 ? "s" : ""} importé${res.created > 1 ? "s" : ""} avec succès.`,
                )
            }
            if (res.failed > 0) {
                toast.warning(`${res.failed} ligne${res.failed > 1 ? "s" : ""} ignorée${res.failed > 1 ? "s" : ""} — voir le détail.`)
            }
        } catch (err: any) {
            finishProgress()
            if (controller.signal.aborted) {
                setError("Import annulé.")
                return
            }
            const sub = parseSubscriptionError(err)
            if (sub.isSubscriptionError) {
                try {
                    const orgId = await resolveOrganizationId()
                    if (orgId) {
                        await subscribeDefaultOrganizationServices(orgId)
                        setError("Le service CRM vient d'être activé — cliquez à nouveau sur « Importer ».")
                        toast.success("Services activés. Vous pouvez relancer l'import.")
                        return
                    }
                } catch { /* fallback */ }
            }
            if (/expiré|too long|timeout/i.test(err?.message ?? "") || err?.name === "FetchTimeoutError") {
                setError("Le serveur met trop de temps à répondre. Vérifiez que le backend est démarré et réessayez.")
            } else {
                setError(err?.message || "Une erreur s'est produite lors de l'import.")
            }
        } finally {
            if (abortRef.current === controller) abortRef.current = null
            setIsImporting(false)
        }
    }

    // ── Render ───────────────────────────────────────────────────────────────
    return (
        <>
            <Button
                variant="outline"
                size="sm"
                onClick={() => setOpen(true)}
                className="h-8 gap-1.5 text-[13px] border-gray-200 hover:border-[#1a73e8] hover:text-[#1a73e8] transition-colors"
            >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                Importer
            </Button>

            <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose() }}>
                <DialogContent className="max-w-[520px] p-0 gap-0 rounded-2xl overflow-hidden shadow-2xl border-0">

                    {/* ── Header ──────────────────────────────────────────── */}
                    <DialogHeader className="px-6 pt-5 pb-4 border-b border-gray-100">
                        <div className="flex items-center justify-between">
                            <DialogTitle className="flex items-center gap-2.5 text-[15px] font-semibold text-[#202124]">
                                <div className="w-7 h-7 rounded-full bg-[#e8f0fe] flex items-center justify-center">
                                    <FileSpreadsheet className="h-4 w-4 text-[#1a73e8]" />
                                </div>
                                Importer des tiers
                            </DialogTitle>
                            <button
                                onClick={handleClose}
                                className="w-7 h-7 rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4] transition-colors"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    </DialogHeader>

                    <div className="px-6 py-5 space-y-5">

                        {/* ── Type chips ──────────────────────────────────── */}
                        <div>
                            <p className="text-xs font-medium text-[#5f6368] mb-2.5 uppercase tracking-wide">
                                Type de tiers
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {TYPES.map((t) => {
                                    const c = TYPE_CONFIG[t]
                                    const Icon = c.icon
                                    const active = t === type
                                    return (
                                        <button
                                            key={t}
                                            disabled={isImporting}
                                            onClick={() => { setType(t); setResult(null); setError(null) }}
                                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium transition-all border ${
                                                active
                                                    ? `${c.color} ${c.textColor} border-transparent shadow-sm`
                                                    : "bg-white text-[#5f6368] border-gray-200 hover:border-gray-300 hover:bg-[#f8f9fa]"
                                            } ${isImporting ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                                        >
                                            <Icon className="h-3.5 w-3.5" />
                                            {c.label}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        {/* ── Template download ────────────────────────────── */}
                        <div className="flex items-center justify-between rounded-xl bg-[#f8f9fa] px-4 py-3">
                            <div className="flex items-center gap-2.5">
                                <FileText className="h-4 w-4 text-[#5f6368]" />
                                <div>
                                    <p className="text-[13px] font-medium text-[#202124]">Modèle CSV</p>
                                    <p className="text-[11px] text-[#5f6368]">Colonnes requises pour {cfg.label.toLowerCase()}</p>
                                </div>
                            </div>
                            <button
                                disabled={isImporting}
                                onClick={async () => {
                                    try { await TierImportService.downloadTemplate(type) }
                                    catch (e: any) { toast.error(e?.message || "Impossible de télécharger le modèle.") }
                                }}
                                className="flex items-center gap-1.5 text-[13px] font-medium text-[#1a73e8] hover:text-[#1557b0] disabled:opacity-50 transition-colors"
                            >
                                <Download className="h-3.5 w-3.5" />
                                Télécharger
                            </button>
                        </div>

                        {/* ── Drop zone ────────────────────────────────────── */}
                        <div>
                            <p className="text-xs font-medium text-[#5f6368] mb-2.5 uppercase tracking-wide">
                                Fichier
                            </p>
                            <div
                                onDragOver={(e) => { e.preventDefault(); if (!isImporting) setDragging(true) }}
                                onDragLeave={() => setDragging(false)}
                                onDrop={handleDrop}
                                onClick={() => { if (!isImporting) fileRef.current?.click() }}
                                className={`relative rounded-xl border-2 transition-all cursor-pointer ${
                                    isImporting
                                        ? "border-[#1a73e8] bg-[#e8f0fe] cursor-not-allowed"
                                        : dragging
                                            ? "border-[#1a73e8] bg-[#e8f0fe] scale-[1.01]"
                                            : file
                                                ? `border-[#34a853] ${cfg.lightBg}`
                                                : "border-dashed border-gray-300 hover:border-[#1a73e8] bg-[#f8f9fa] hover:bg-[#f0f4ff]"
                                }`}
                            >
                                <div className="py-8 px-4 text-center">
                                    {isImporting ? (
                                        <div className="space-y-3">
                                            <Loader2 className="h-8 w-8 text-[#1a73e8] mx-auto animate-spin" />
                                            <p className="text-sm font-medium text-[#1a73e8]">Import en cours…</p>
                                            <p className="text-xs text-[#5f6368]">{file?.name}</p>
                                            {/* Progress bar */}
                                            <div className="mx-auto max-w-[200px]">
                                                <div className="h-1.5 rounded-full bg-[#c5d9f8] overflow-hidden">
                                                    <div
                                                        className="h-full bg-[#1a73e8] rounded-full transition-all duration-300"
                                                        style={{ width: `${progress}%` }}
                                                    />
                                                </div>
                                                <p className="text-[11px] text-[#1a73e8] mt-1">{Math.round(progress)}%</p>
                                            </div>
                                        </div>
                                    ) : file ? (
                                        <div className="space-y-1.5">
                                            <CheckCircle2 className="h-7 w-7 text-[#34a853] mx-auto" />
                                            <p className="text-[13px] font-medium text-[#202124]">{file.name}</p>
                                            <p className="text-[11px] text-[#5f6368]">
                                                {(file.size / 1024).toFixed(0)} Ko — cliquez pour changer
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-2">
                                            <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center mx-auto shadow-sm">
                                                <Upload className="h-5 w-5 text-[#5f6368]" />
                                            </div>
                                            <p className="text-[13px] font-medium text-[#202124]">
                                                Glissez votre fichier ici
                                            </p>
                                            <p className="text-xs text-[#5f6368]">
                                                ou cliquez pour parcourir · .csv, .xlsx, .xls · max 10 Mo
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <input
                                ref={fileRef}
                                type="file"
                                accept=".csv,.xlsx,.xls"
                                className="hidden"
                                disabled={isImporting}
                                onChange={handleFileInput}
                            />
                        </div>

                        {/* ── Error ────────────────────────────────────────── */}
                        {error && (
                            <div className="flex items-start gap-3 rounded-xl bg-[#fce8e6] px-4 py-3">
                                <AlertCircle className="h-4 w-4 text-[#d93025] shrink-0 mt-0.5" />
                                <p className="text-[13px] text-[#c5221f]">{error}</p>
                            </div>
                        )}

                        {/* ── Results ──────────────────────────────────────── */}
                        {result && (
                            <div className="rounded-xl border border-gray-100 bg-white shadow-sm overflow-hidden">
                                {/* Summary row */}
                                <div className="flex items-center gap-2 px-4 py-3 bg-[#f8f9fa] border-b border-gray-100">
                                    <CheckCircle2 className="h-4 w-4 text-[#34a853]" />
                                    <p className="text-[13px] font-semibold text-[#202124]">Import terminé</p>
                                </div>
                                <div className="grid grid-cols-3 divide-x divide-gray-100">
                                    <StatCell label="Total" value={result.total} color="text-[#202124]" />
                                    <StatCell label="Créés" value={result.created} color="text-[#1e8e3e]" bg="bg-[#e6f4ea]" />
                                    <StatCell label="Ignorés" value={result.failed} color={result.failed > 0 ? "text-[#d93025]" : "text-[#202124]"} bg={result.failed > 0 ? "bg-[#fce8e6]" : undefined} />
                                </div>

                                {/* Error list */}
                                {result.errors.length > 0 && (
                                    <div className="border-t border-gray-100">
                                        <div className="flex items-center justify-between px-4 py-2.5">
                                            <p className="text-[12px] font-medium text-[#d93025]">
                                                {result.errors.length} erreur{result.errors.length > 1 ? "s" : ""} détectée{result.errors.length > 1 ? "s" : ""}
                                            </p>
                                            <button
                                                onClick={() => TierImportService.exportErrorsCsv(result, type)}
                                                className="flex items-center gap-1 text-[12px] text-[#1a73e8] hover:text-[#1557b0] font-medium transition-colors"
                                            >
                                                <Download className="h-3 w-3" />
                                                Exporter
                                            </button>
                                        </div>
                                        <div className="max-h-44 overflow-y-auto divide-y divide-gray-50">
                                            {(showAllErrors ? result.errors : result.errors.slice(0, 5)).map((e, i) => (
                                                <div key={i} className="flex items-start gap-2.5 px-4 py-2 hover:bg-[#fce8e6]/30">
                                                    <span className="shrink-0 mt-0.5 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#fce8e6] text-[#d93025]">
                                                        L.{e.row}
                                                    </span>
                                                    <p className="text-[12px] text-[#5f6368] leading-relaxed">
                                                        {e.field ? <span className="font-medium text-[#202124]">[{e.field}]</span> : null}{" "}
                                                        {e.message}
                                                        {e.rawValue ? <span className="text-[11px] text-gray-400"> · «{e.rawValue}»</span> : null}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                        {result.errors.length > 5 && (
                                            <button
                                                onClick={() => setShowAllErrors((v) => !v)}
                                                className="w-full py-2 text-[12px] text-[#1a73e8] hover:bg-[#f8f9fa] font-medium transition-colors border-t border-gray-100"
                                            >
                                                {showAllErrors
                                                    ? "Réduire"
                                                    : `Voir ${result.errors.length - 5} erreur${result.errors.length - 5 > 1 ? "s" : ""} de plus`}
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* ── Footer ──────────────────────────────────────────── */}
                    <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-[#f8f9fa]">
                        {isImporting ? (
                            <button
                                onClick={() => { abortRef.current?.abort(); setIsImporting(false); setError("Import annulé.") }}
                                className="text-[13px] text-[#d93025] hover:text-[#c5221f] font-medium transition-colors"
                            >
                                Annuler l'import
                            </button>
                        ) : (
                            <button
                                onClick={handleClose}
                                className="text-[13px] text-[#5f6368] hover:text-[#202124] font-medium transition-colors"
                            >
                                {result ? "Fermer" : "Annuler"}
                            </button>
                        )}

                        {!result && (
                            <button
                                disabled={!file || isImporting}
                                onClick={handleImport}
                                className={`flex items-center gap-2 px-5 py-2 rounded-full text-[13px] font-medium transition-all ${
                                    !file || isImporting
                                        ? "bg-[#f1f3f4] text-[#bdc1c6] cursor-not-allowed"
                                        : "bg-[#1a73e8] text-white hover:bg-[#1557b0] shadow-sm hover:shadow-md"
                                }`}
                            >
                                {isImporting ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                    <Upload className="h-4 w-4" />
                                )}
                                {isImporting ? "Import en cours…" : "Importer"}
                            </button>
                        )}

                        {result && result.created > 0 && (
                            <button
                                onClick={() => { setFile(null); setResult(null); setError(null); if (fileRef.current) fileRef.current.value = "" }}
                                className="flex items-center gap-1.5 px-5 py-2 rounded-full text-[13px] font-medium bg-[#e6f4ea] text-[#1e8e3e] hover:bg-[#ceead6] transition-colors"
                            >
                                <Upload className="h-4 w-4" />
                                Nouvel import
                            </button>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </>
    )
}

// ── Sub-components ────────────────────────────────────────────────────────────
function StatCell({ label, value, color, bg }: { label: string; value: number; color: string; bg?: string }) {
    return (
        <div className={`flex flex-col items-center py-3 ${bg ?? ""}`}>
            <span className={`text-xl font-bold ${color}`}>{value}</span>
            <span className="text-[11px] text-[#5f6368] mt-0.5">{label}</span>
        </div>
    )
}

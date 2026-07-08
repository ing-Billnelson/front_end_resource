"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Upload, FileText, Trash2, Download, Loader2, Plus, X
} from "lucide-react"
import {
    TierDocumentService,
    TierDocument,
    TierDocumentType,
    KycDocumentType,
    DocumentVerificationStatus,
    TIER_DOCUMENT_TYPE_LABELS,
    KYC_DOCUMENT_TYPE_LABELS,
} from "@/lib/services/TierDocumentService"
import { proxyAssetUrl } from "@/lib/api"
import { getStoredToken } from "@/lib/stores/auth.store"
import { toast } from "sonner"
import { useConfirm } from "@/hooks/use-confirm"

interface TierDocumentsSectionProps {
    tierId: string
}

const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp',
    'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']

const STATUS_BADGE: Record<DocumentVerificationStatus, { label: string; className: string }> = {
    PENDING: { label: 'En vérification', className: 'bg-amber-50 text-amber-700 border-amber-200' },
    ACCEPTED: { label: 'Accepté', className: 'bg-green-50 text-green-700 border-green-200' },
    REJECTED: { label: 'Rejeté', className: 'bg-red-50 text-red-700 border-red-200' },
}

const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`
    return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`
}

export function TierDocumentsSection({ tierId }: TierDocumentsSectionProps) {
    const [documents, setDocuments] = useState<TierDocument[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [isUploading, setIsUploading] = useState(false)
    const [showUpload, setShowUpload] = useState(false)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [docType, setDocType] = useState<TierDocumentType>('AUTRE')
    const [kycType, setKycType] = useState<KycDocumentType>('ID_CARD')
    const [docLabel, setDocLabel] = useState('')
    const [deletingId, setDeletingId] = useState<string | null>(null)
    const fileRef = useRef<HTMLInputElement>(null)
    const { ConfirmDialog, confirm } = useConfirm()

    useEffect(() => {
        loadDocuments()
    }, [tierId])

    const loadDocuments = async () => {
        setIsLoading(true)
        try {
            const docs = await TierDocumentService.listDocuments(tierId)
            setDocuments(docs)
        } catch {
            setDocuments([])
        } finally {
            setIsLoading(false)
        }
    }

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        if (!ALLOWED_TYPES.includes(file.type)) {
            toast.error('Format non supporté. Utilisez PDF, JPEG, PNG ou DOCX.')
            return
        }
        if (file.size > 10 * 1024 * 1024) {
            toast.error('Fichier trop grand (max 10 Mo).')
            return
        }
        setSelectedFile(file)
        if (!docLabel) setDocLabel(file.name.replace(/\.[^.]+$/, ''))
    }

    const handleUpload = async () => {
        if (!selectedFile) return
        setIsUploading(true)
        try {
            const doc = await TierDocumentService.uploadDocument(
                tierId,
                selectedFile,
                docType,
                docLabel || undefined,
                docType === 'IDENTIFICATION' ? kycType : undefined,
            )
            setDocuments(prev => [...prev, doc])
            setSelectedFile(null)
            setDocLabel('')
            setDocType('AUTRE')
            setKycType('ID_CARD')
            setShowUpload(false)
            if (fileRef.current) fileRef.current.value = ''
            toast.success(
                docType === 'IDENTIFICATION'
                    ? 'Document envoyé — vérification VerifID en cours'
                    : 'Document ajouté avec succès',
            )
        } catch (err: any) {
            toast.error(err?.message || 'Erreur lors de l\'upload')
        } finally {
            setIsUploading(false)
        }
    }

    const handleDelete = async (docId: string) => {
        if (!(await confirm('Voulez-vous vraiment supprimer ce document ?'))) return
        setDeletingId(docId)
        try {
            await TierDocumentService.deleteDocument(tierId, docId)
            setDocuments(prev => prev.filter(d => d.id !== docId))
        } catch (err: any) {
            toast.error(err?.message || 'Erreur lors de la suppression')
        } finally {
            setDeletingId(null)
        }
    }

    const handleDownload = async (doc: TierDocument) => {
        const token = getStoredToken()
        const path = doc.file?.publicUrl || doc.file?.url || `/api/files/${doc.storedFileId}`
        const url = proxyAssetUrl(path)
        const res = await fetch(url, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
        if (!res.ok) {
            toast.error('Téléchargement impossible')
            return
        }
        const blob = await res.blob()
        const filename = doc.file?.originalFilename || doc.label || doc.id
        const a = document.createElement('a')
        a.href = URL.createObjectURL(blob)
        a.download = filename
        a.click()
        URL.revokeObjectURL(a.href)
    }

    return (
        <div className="space-y-4">
            <ConfirmDialog />
            <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-800 text-sm flex items-center gap-2">
                    <FileText className="h-4 w-4 text-blue-600" />
                    Documents ({documents.length})
                </h3>
                <Button size="sm" variant="outline" onClick={() => setShowUpload(v => !v)}>
                    {showUpload ? <><X className="h-4 w-4 mr-1" /> Annuler</> : <><Plus className="h-4 w-4 mr-1" /> Ajouter</>}
                </Button>
            </div>

            {showUpload && (
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 space-y-3">
                    <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider">Nouveau document</p>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <Label className="text-xs text-gray-600 mb-1 block">Type de document</Label>
                            <Select value={docType} onValueChange={(v) => setDocType(v as TierDocumentType)}>
                                <SelectTrigger className="h-8 text-xs">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {(Object.keys(TIER_DOCUMENT_TYPE_LABELS) as TierDocumentType[]).map(t => (
                                        <SelectItem key={t} value={t} className="text-xs">
                                            {TIER_DOCUMENT_TYPE_LABELS[t]}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label className="text-xs text-gray-600 mb-1 block">Libellé (optionnel)</Label>
                            <Input
                                className="h-8 text-xs"
                                placeholder="Ex: RC 2024"
                                value={docLabel}
                                onChange={e => setDocLabel(e.target.value)}
                            />
                        </div>
                    </div>
                    {docType === 'IDENTIFICATION' && (
                        <div>
                            <Label className="text-xs text-gray-600 mb-1 block">Type de pièce (VerifID)</Label>
                            <Select value={kycType} onValueChange={(v) => setKycType(v as KycDocumentType)}>
                                <SelectTrigger className="h-8 text-xs">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {(Object.keys(KYC_DOCUMENT_TYPE_LABELS) as KycDocumentType[]).map(t => (
                                        <SelectItem key={t} value={t} className="text-xs">
                                            {KYC_DOCUMENT_TYPE_LABELS[t]}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    )}
                    <div>
                        <Label className="text-xs text-gray-600 mb-1 block">Fichier (PDF, JPEG, PNG, DOCX — max 10 Mo)</Label>
                        <div
                            className="border-2 border-dashed border-blue-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 transition-colors"
                            onClick={() => fileRef.current?.click()}
                        >
                            {selectedFile ? (
                                <p className="text-sm text-blue-700 font-medium">{selectedFile.name} ({formatSize(selectedFile.size)})</p>
                            ) : (
                                <div className="space-y-1">
                                    <Upload className="h-6 w-6 text-blue-400 mx-auto" />
                                    <p className="text-xs text-gray-500">Cliquez pour sélectionner un fichier</p>
                                </div>
                            )}
                        </div>
                        <input ref={fileRef} type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx" className="hidden" onChange={handleFileSelect} />
                    </div>
                    <Button
                        size="sm"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        disabled={!selectedFile || isUploading}
                        onClick={handleUpload}
                    >
                        {isUploading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Upload en cours…</> : <><Upload className="h-4 w-4 mr-2" /> Uploader</>}
                    </Button>
                </div>
            )}

            {isLoading ? (
                <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
                </div>
            ) : documents.length === 0 ? (
                <div className="text-center py-8">
                    <FileText className="h-10 w-10 text-gray-200 mx-auto mb-3" />
                    <p className="text-sm text-gray-400">Aucun document joint</p>
                    <p className="text-xs text-gray-300 mt-1">RC, attestations fiscales, pièces d&apos;identité…</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {documents.map(doc => {
                        const status = doc.verificationStatus || doc.file?.analysisStatus
                        const badge = status ? STATUS_BADGE[status] : null
                        return (
                            <div key={doc.id} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 bg-white hover:bg-gray-50 transition-colors">
                                <FileText className="h-5 w-5 text-blue-500 shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-800 truncate">
                                        {doc.label || doc.file?.originalFilename || 'Document'}
                                    </p>
                                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                                        <Badge className="bg-blue-50 text-blue-700 text-[10px] px-1.5 py-0 border border-blue-200">
                                            {TIER_DOCUMENT_TYPE_LABELS[doc.documentType] || doc.documentType}
                                        </Badge>
                                        {badge && (
                                            <Badge className={`text-[10px] px-1.5 py-0 border ${badge.className}`}>
                                                {badge.label}
                                            </Badge>
                                        )}
                                        {doc.file?.size ? (
                                            <span className="text-[10px] text-gray-400">{formatSize(doc.file.size)}</span>
                                        ) : null}
                                        {doc.uploadedAt && (
                                            <span className="text-[10px] text-gray-400">
                                                {new Date(doc.uploadedAt).toLocaleDateString('fr-FR')}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 shrink-0">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-7 w-7 text-gray-400 hover:text-blue-600"
                                        onClick={() => handleDownload(doc)}
                                    >
                                        <Download className="h-3.5 w-3.5" />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-7 w-7 text-gray-400 hover:text-red-600"
                                        disabled={deletingId === doc.id}
                                        onClick={() => handleDelete(doc.id)}
                                    >
                                        {deletingId === doc.id
                                            ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                            : <Trash2 className="h-3.5 w-3.5" />}
                                    </Button>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { Camera, X, Loader2, Upload } from "lucide-react"
import { toast } from "sonner"
import { FilesService } from "@/lib/services/FilesService"
import { fetchAuthedBlob } from "@/lib/display/authed-blob"
import { toBackendFileUri } from "@/lib/display/file-id"
import { isProtectedImageUrl, resolveImageSrc } from "@/lib/display/image-url"

interface LogoUploadProps {
    currentUrl?: string
    onUpload: (url: string) => void
    onRemove?: () => void
    size?: "sm" | "md" | "lg"
    label?: string
}

const sizeClasses = {
    sm: "h-16 w-16",
    md: "h-24 w-24",
    lg: "h-32 w-32",
}

export function LogoUpload({ currentUrl, onUpload, onRemove, size = "md", label = "Logo" }: LogoUploadProps) {
    const [isUploading, setIsUploading] = useState(false)
    const [preview, setPreview] = useState<string | null>(null)
    const [dragOver, setDragOver] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    // Load existing logo — public URLs directly; protected /api/files via authenticated fetch
    useEffect(() => {
        if (!currentUrl) {
            setPreview(null)
            return
        }

        const resolved = resolveImageSrc(currentUrl)
        if (!resolved) {
            setPreview(null)
            return
        }

        if (!isProtectedImageUrl(resolved)) {
            setPreview(resolved)
            return
        }

        let objectUrl: string | null = null
        let cancelled = false
        const load = async () => {
            const blob = await fetchAuthedBlob(resolved)
            if (!blob || cancelled) return
            objectUrl = URL.createObjectURL(blob)
            if (!cancelled) setPreview(objectUrl)
        }
        load()
        return () => {
            cancelled = true
            if (objectUrl) URL.revokeObjectURL(objectUrl)
        }
    }, [currentUrl])

    const handleFileSelect = useCallback(async (file: File) => {
        // Validate file
        if (!file.type.startsWith("image/")) {
            toast.error("Veuillez sélectionner une image (JPEG, PNG, WebP, etc.)")
            return
        }
        if (file.size > 2 * 1024 * 1024) {
            toast.error("L'image ne doit pas dépasser 2 Mo")
            return
        }

        // Show preview immediately
        const objectUrl = URL.createObjectURL(file)
        setPreview(objectUrl)
        setIsUploading(true)

        try {
            const storedFile = await FilesService.uploadFile({ file })
            const fileId = storedFile.id
            const logoUri = fileId
                ? toBackendFileUri(fileId) ?? `/api/files/${fileId}`
                : storedFile.publicUrl?.startsWith("http")
                  ? storedFile.publicUrl
                  : toBackendFileUri(storedFile.publicUrl) ?? storedFile.publicUrl ?? ""

            onUpload(logoUri)
        } catch (err) {
            console.error("Logo upload failed:", err)
            setPreview(currentUrl || null)
            toast.error("Erreur lors de l'upload du logo. Veuillez réessayer.")
        } finally {
            setIsUploading(false)
        }
    }, [currentUrl, onUpload])

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setDragOver(false)
        const file = e.dataTransfer.files?.[0]
        if (file) handleFileSelect(file)
    }, [handleFileSelect])

    const handleRemove = () => {
        setPreview(null)
        if (inputRef.current) inputRef.current.value = ""
        onRemove?.()
    }

    return (
        <div className="flex flex-col items-center gap-2">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</p>
            <div
                className={`
                    relative ${sizeClasses[size]} rounded-full border-2 border-dashed 
                    ${dragOver ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50"}
                    flex items-center justify-center cursor-pointer overflow-hidden
                    transition-all duration-200 hover:border-blue-400 hover:bg-blue-50/50
                    group
                `}
                onClick={() => !isUploading && inputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
            >
                {isUploading ? (
                    <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />
                ) : preview ? (
                    <>
                        <img
                            src={preview}
                            alt="Logo"
                            className="h-full w-full object-cover"
                            onError={() => setPreview(null)}
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Camera className="h-5 w-5 text-white" />
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center gap-1">
                        <Upload className="h-5 w-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                        <span className="text-[9px] text-gray-400 group-hover:text-blue-500">Photo</span>
                    </div>
                )}
                
                <input
                    ref={inputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleFileSelect(file)
                    }}
                />
            </div>

            {preview && onRemove && (
                <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); handleRemove() }}
                    className="text-[10px] text-red-500 hover:text-red-700 flex items-center gap-0.5 transition-colors"
                >
                    <X className="h-3 w-3" />
                    Supprimer
                </button>
            )}

            <p className="text-[10px] text-gray-400">
                JPEG, PNG, WebP • Max 2 Mo
            </p>
        </div>
    )
}

"use client"

import { useRef, useState } from "react"
import { Camera, Loader2, X } from "lucide-react"
import { API_BASE_URL } from "@/lib/api"
import { FilesService } from "@/lib"
import { AuthedImage } from "@/components/ui/authed-image"

interface LogoUploaderProps {
    name: string
    value?: string
    onChange: (url: string | undefined) => void
    colorClass?: string
}

export function LogoUploader({ name, value, onChange, colorClass = "bg-gray-100 text-gray-700" }: LogoUploaderProps) {
    const inputRef = useRef<HTMLInputElement>(null)
    const [uploading, setUploading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleFile = async (file: File) => {
        if (file.size > 2 * 1024 * 1024) {
            setError("Fichier trop volumineux (max 2 Mo)")
            return
        }
        setError(null)
        setUploading(true)
        try {
            const stored = await FilesService.uploadFile({ file })
            const logoUri = stored.id
                ? `${API_BASE_URL}/api/files/${stored.id}`
                : stored.publicUrl?.startsWith("http")
                  ? stored.publicUrl
                  : `${API_BASE_URL}${stored.publicUrl || ""}`
            onChange(logoUri)
        } catch {
            setError("Échec de l'upload, réessayez")
        } finally {
            setUploading(false)
        }
    }

    const initial = name?.charAt(0)?.toUpperCase() || "?"

    return (
        <div className="flex items-center gap-4">
            <div className="relative group shrink-0">
                <div
                    className="h-16 w-16 cursor-pointer ring-2 ring-gray-200 ring-offset-1 rounded-full overflow-hidden"
                    onClick={() => !uploading && inputRef.current?.click()}
                >
                    <AuthedImage
                        src={value}
                        alt={name}
                        className="rounded-full"
                        fallback={
                            <div className={`flex h-full w-full items-center justify-center rounded-full text-xl font-bold ${colorClass}`}>
                                {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : initial}
                            </div>
                        }
                    />
                </div>
                <button
                    type="button"
                    onClick={() => !uploading && inputRef.current?.click()}
                    className="absolute inset-0 rounded-full bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                    aria-label="Changer le logo"
                >
                    <Camera className="h-5 w-5 text-white" />
                </button>
                {value && !uploading && (
                    <button
                        type="button"
                        onClick={() => onChange(undefined)}
                        className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white flex items-center justify-center shadow"
                        aria-label="Supprimer le logo"
                    >
                        <X className="h-3 w-3" />
                    </button>
                )}
            </div>
            <div className="text-sm">
                <p className="font-medium text-gray-700">Logo / Photo</p>
                <p className="text-gray-400 text-xs">JPG, PNG, SVG · Max 2 Mo</p>
                <button
                    type="button"
                    onClick={() => !uploading && inputRef.current?.click()}
                    disabled={uploading}
                    className="mt-1 text-blue-600 hover:text-blue-700 font-medium disabled:opacity-50"
                >
                    {uploading ? "Upload en cours…" : value ? "Changer l'image" : "Choisir un fichier"}
                </button>
                {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
            </div>
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={e => {
                    const file = e.target.files?.[0]
                    if (file) handleFile(file)
                    e.target.value = ""
                }}
            />
        </div>
    )
}

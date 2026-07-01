"use client"

import { LogoUpload } from "@/components/ui/logo-upload"
import { extractStoredFileId, toBackendFileUri } from "@/lib/display/file-id"

export type MemberPhotoValue = {
    photoUri?: string
    photoId?: string
}

interface Props {
    value?: MemberPhotoValue
    onChange: (value: MemberPhotoValue) => void
    disabled?: boolean
    label?: string
}

export function MemberPhotoUpload({ value, onChange, disabled, label = "Photo de profil" }: Props) {
    const currentUrl = value?.photoUri ?? (value?.photoId ? toBackendFileUri(value.photoId) : undefined)

    return (
        <div className={disabled ? "opacity-60 pointer-events-none" : undefined}>
            <p className="text-sm font-medium mb-2">{label}</p>
            <LogoUpload
                currentUrl={currentUrl}
                size="md"
                label={label}
                onUpload={(uri) => {
                    const photoId = extractStoredFileId(uri)
                    onChange({ photoUri: uri, ...(photoId ? { photoId } : {}) })
                }}
                onRemove={() => onChange({})}
            />
            <p className="text-xs text-muted-foreground mt-2">
                JPEG, PNG ou WebP — 2 Mo max. Stockée de façon sécurisée sur le serveur.
            </p>
        </div>
    )
}

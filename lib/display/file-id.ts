const FILE_UUID_RE =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

const FILE_PATH_RE =
    /\/(?:api(?:\/proxy)?\/)?files\/([0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})/i

/** Extracts a stored file UUID from backend or BFF logo paths. */
export function extractStoredFileId(value?: string | null): string | undefined {
    if (!value) return undefined
    const trimmed = value.trim()
    if (!trimmed) return undefined
    if (FILE_UUID_RE.test(trimmed)) return trimmed
    return trimmed.match(FILE_PATH_RE)?.[1]
}

/** Canonical backend URI persisted in third-party.logoUri. */
export function toBackendFileUri(value?: string | null): string | undefined {
    const id = extractStoredFileId(value)
    return id ? `/api/files/${id}` : value?.trim() || undefined
}

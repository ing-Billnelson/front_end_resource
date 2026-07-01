import { API_PREFIX, clientAuthHeaders } from "@/lib/api-config"
import { unwrap } from "@/lib/api-envelope"
import { resolveOrganizationId } from "@/lib/auth/resolve-org"
import { FetchAbortedError, FetchTimeoutError, fetchWithTimeout } from "@/lib/http/fetch-with-timeout"
import { getStoredOrganizationId, getStoredTenantId, getStoredToken } from "@/lib/stores/auth.store"

export type TierImportType = "CUSTOMER" | "SUPPLIER" | "PROSPECT" | "SALESAGENT"

export interface TierImportError {
    row: number
    field?: string
    message: string
    rawValue?: string
}

export interface TierImportResult {
    total: number
    created: number
    failed: number
    errors: TierImportError[]
}

function authHeaders(extra?: Record<string, string>): Record<string, string> {
    const token = getStoredToken()
    const tenantId = getStoredTenantId()
    const organizationId = getStoredOrganizationId()
    return {
        ...clientAuthHeaders(),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(tenantId ? { "X-Tenant-Id": tenantId } : {}),
        ...(organizationId ? { "X-Organization-Id": organizationId } : {}),
        ...extra,
    }
}

function mapImportResult(raw: Record<string, any>): TierImportResult {
    return {
        total: raw.totalRows ?? 0,
        created: raw.created ?? 0,
        failed: raw.skipped ?? 0,
        errors: (raw.errors ?? []).map((e: Record<string, any>) => ({
            row: e.rowNumber ?? 0,
            field: e.field,
            message: e.message ?? "Erreur inconnue",
            rawValue: e.rawValue,
        })),
    }
}

function triggerDownload(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
}

function mapFetchError(error: unknown): Error {
    if (error instanceof FetchAbortedError) {
        return new Error("Import annulé.")
    }
    if (error instanceof FetchTimeoutError) {
        return error
    }
    if (error instanceof Error) {
        return error
    }
    return new Error("Erreur lors de l'import.")
}

export class TierImportService {
    static async importFile(
        file: File,
        type: TierImportType,
        signal?: AbortSignal,
    ): Promise<TierImportResult> {
        const organizationId = await resolveOrganizationId()
        const tenantId = getStoredTenantId()
        if (!organizationId) {
            throw new Error("Aucune organisation active. Sélectionnez une organisation avant d'importer.")
        }
        if (!tenantId) {
            throw new Error("Session invalide — reconnectez-vous.")
        }

        const form = new FormData()
        form.append("file", file)

        try {
            const response = await fetchWithTimeout(
                `${API_PREFIX}/v1/tiers/import?type=${encodeURIComponent(type)}&organizationId=${encodeURIComponent(organizationId)}`,
                {
                    method: "POST",
                    headers: authHeaders(),
                    body: form,
                    signal,
                },
                120_000,
            )

            if (!response.ok) {
                let body: Record<string, any> = {}
                try {
                    body = await response.json()
                } catch {
                    /* ignore */
                }
                const msg = body.message || body.error || body.errorCode || "Erreur lors de l'import."
                const error = new Error(msg) as Error & { errorCode?: string; status?: number }
                error.errorCode = body.errorCode
                error.status = response.status
                throw error
            }

            const raw = unwrap<Record<string, any>>(await response.json())
            return mapImportResult(raw)
        } catch (error) {
            throw mapFetchError(error)
        }
    }

    static async downloadTemplate(type: TierImportType, signal?: AbortSignal): Promise<void> {
        try {
            const response = await fetchWithTimeout(
                `${API_PREFIX}/v1/tiers/import/template?type=${encodeURIComponent(type)}`,
                { headers: authHeaders(), signal },
                30_000,
            )
            if (!response.ok) {
                throw new Error("Impossible de télécharger le modèle CSV.")
            }
            const csv = await response.text()
            const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" })
            triggerDownload(blob, `import_template_${type.toLowerCase()}.csv`)
        } catch (error) {
            throw mapFetchError(error)
        }
    }

    static exportErrorsCsv(result: TierImportResult, type: TierImportType): void {
        const header = "Ligne,Champ,Message,Valeur"
        const lines = result.errors.map((e) =>
            [e.row, e.field ?? "", e.message, e.rawValue ?? ""]
                .map((v) => `"${String(v).replace(/"/g, '""')}"`)
                .join(","),
        )
        const blob = new Blob(["\uFEFF" + [header, ...lines].join("\n")], {
            type: "text/csv;charset=utf-8;",
        })
        triggerDownload(blob, `import_erreurs_${type.toLowerCase()}.csv`)
    }
}

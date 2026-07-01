import { API_PREFIX, clientAuthHeaders } from "@/lib/api-config"
import { FetchAbortedError, FetchTimeoutError, fetchWithTimeout } from "@/lib/http/fetch-with-timeout"
import { resolveOrganizationId } from "@/lib/auth/resolve-org"
import { getStoredOrganizationId, getStoredTenantId, getStoredToken } from "@/lib/stores/auth.store"
import type { TierImportType } from "@/lib/services/TierImportService"

function authHeaders(): Record<string, string> {
    const token = getStoredToken()
    const tenantId = getStoredTenantId()
    const organizationId = getStoredOrganizationId()
    return {
        ...clientAuthHeaders(),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(tenantId ? { "X-Tenant-Id": tenantId } : {}),
        ...(organizationId ? { "X-Organization-Id": organizationId } : {}),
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

export class TierExportService {
    /** Export serveur — CSV compatible avec le modèle d'import. */
    static async downloadExport(type: TierImportType): Promise<void> {
        const organizationId = await resolveOrganizationId()
        if (!organizationId) {
            throw new Error("Aucune organisation active. Sélectionnez une organisation avant d'exporter.")
        }

        try {
            const response = await fetchWithTimeout(
                `${API_PREFIX}/v1/tiers/export?type=${encodeURIComponent(type)}&organizationId=${encodeURIComponent(organizationId)}`,
                { headers: authHeaders() },
                120_000,
            )

            if (!response.ok) {
                let msg = "Erreur lors de l'export."
                try {
                    const body = await response.json()
                    msg = body.message || body.errorCode || msg
                } catch {
                    /* ignore */
                }
                throw new Error(msg)
            }

            const csv = await response.text()
            const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" })
            triggerDownload(blob, `export_${type.toLowerCase()}_${new Date().toISOString().slice(0, 10)}.csv`)
        } catch (error: any) {
            if (error instanceof FetchAbortedError) {
                throw new Error("Export annulé.")
            }
            if (error instanceof FetchTimeoutError) {
                throw error
            }
            throw error instanceof Error ? error : new Error("Erreur lors de l'export.")
        }
    }
}

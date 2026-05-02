import { getStoredToken } from '@/lib/stores/auth.store';
import { resolveOrganizationId } from '@/lib/auth/resolve-org';
import { API_BASE_URL } from '@/lib/api';

export type TierImportType = 'CUSTOMER' | 'SUPPLIER' | 'PROSPECT' | 'SALESAGENT';

export interface TierImportError {
    row: number;
    field?: string;
    message: string;
}

export interface TierImportResult {
    total: number;
    created: number;
    failed: number;
    errors: TierImportError[];
}

export class TierImportService {
    /**
     * POST /api/v1/tiers/import?type={type}
     * Imports tiers from a CSV or XLSX file.
     */
    public static async importFile(
        file: File,
        type: TierImportType,
    ): Promise<TierImportResult> {
        const token = getStoredToken();
        const tenantId = await resolveOrganizationId();

        if (!tenantId) {
            throw new Error("Aucune organisation active. Créez ou rejoignez une organisation avant d'importer des données.");
        }

        const formData = new FormData();
        formData.append('file', file);

        const url = `${API_BASE_URL}/api/v1/tiers/import?type=${type}`;
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                'X-Tenant-ID': tenantId,
            },
            body: formData,
        });

        if (!res.ok) {
            let msg = `Erreur ${res.status}`;
            try {
                const err = await res.json();
                msg = err.message || msg;
            } catch {
                // ignore
            }
            throw new Error(msg);
        }

        return res.json();
    }

    /** Download a CSV template for a given tier type */
    public static async downloadTemplate(type: TierImportType): Promise<void> {
        const token = getStoredToken();
        const url = `${API_BASE_URL}/api/v1/tiers/import/template?type=${type}`;
        const res = await fetch(url, {
            method: 'GET',
            headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (!res.ok) return;
        const blob = await res.blob();
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `template_${type.toLowerCase()}.csv`;
        a.click();
        URL.revokeObjectURL(a.href);
    }
}

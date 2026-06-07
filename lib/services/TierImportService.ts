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

/**
 * Bulk import of tiers.
 *
 * The legacy `/api/v1/tiers/import` endpoint no longer exists on the new backend, which has
 * no generic third-party CSV/XLSX import surface yet. Until an equivalent is exposed and
 * validated, import degrades gracefully with a clear message.
 */
const UNAVAILABLE =
    "L'import en masse des tiers n'est pas disponible sur ce backend. Créez les tiers manuellement pour l'instant.";

export class TierImportService {
    public static importFile(_file: File, _type: TierImportType): Promise<TierImportResult> {
        return Promise.reject(new Error(UNAVAILABLE));
    }

    public static downloadTemplate(_type: TierImportType): Promise<void> {
        return Promise.reject(new Error(UNAVAILABLE));
    }
}

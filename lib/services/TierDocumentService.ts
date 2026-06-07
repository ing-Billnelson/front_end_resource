export type TierDocumentType =
    | 'REGISTRE_COMMERCE'
    | 'STATUTS'
    | 'CARTE_CONTRIBUABLE'
    | 'POUVOIR_SIGNATAIRE'
    | 'CONTRAT'
    | 'BILAN_FINANCIER'
    | 'IDENTIFICATION'
    | 'AUTRE';

export const TIER_DOCUMENT_TYPE_LABELS: Record<TierDocumentType, string> = {
    REGISTRE_COMMERCE: 'Registre de Commerce',
    STATUTS: 'Statuts de l\'Entreprise',
    CARTE_CONTRIBUABLE: 'Carte de Contribuable',
    POUVOIR_SIGNATAIRE: 'Pouvoir Signataire',
    CONTRAT: 'Contrat',
    BILAN_FINANCIER: 'Bilan Financier',
    IDENTIFICATION: 'Pièce d\'Identité',
    AUTRE: 'Autre',
};

export interface TierDocument {
    id: string;
    tierId: string;
    documentType: TierDocumentType;
    label?: string;
    storedFileId: string;
    uploadedBy?: string;
    uploadedAt?: string;
    file?: {
        id: string;
        originalFilename: string;
        contentType: string;
        size: number;
        url?: string;
    };
}

/**
 * Tier documents.
 *
 * The legacy `/api/v1/tiers/{tierId}/documents` surface no longer exists. The new backend
 * manages documents through the generic `document-hub` / `document-governance` model
 * (`/api/document-hub/links`, `/api/document-hub/targets/{targetType}/{targetId}`), which
 * uses a different shape (upload via `/api/files`, then link to a target). Until that flow
 * is wired & validated against a running backend, these methods degrade gracefully.
 */
const UNAVAILABLE =
    "La gestion documentaire des tiers a migré vers le nouveau hub documentaire et n'est pas encore reconnectée.";

export class TierDocumentService {
    public static listDocuments(_tierId: string): Promise<TierDocument[]> {
        return Promise.resolve([]);
    }

    public static uploadDocument(
        _tierId: string,
        _file: File,
        _documentType: TierDocumentType,
        _label?: string,
    ): Promise<TierDocument> {
        return Promise.reject(new Error(UNAVAILABLE));
    }

    public static deleteDocument(_tierId: string, _docId: string): Promise<void> {
        return Promise.reject(new Error(UNAVAILABLE));
    }
}

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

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

export class TierDocumentService {

    /** GET /api/v1/tiers/{tierId}/documents — list all documents for a tier */
    public static listDocuments(tierId: string): CancelablePromise<TierDocument[]> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/tiers/{tierId}/documents',
            path: { tierId },
        });
    }

    /** POST /api/v1/tiers/{tierId}/documents — upload a document */
    public static uploadDocument(
        tierId: string,
        file: File,
        documentType: TierDocumentType,
        label?: string,
    ): CancelablePromise<TierDocument> {
        const nativeFormData = new FormData();
        nativeFormData.append('file', file);

        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/tiers/{tierId}/documents',
            path: { tierId },
            query: {
                documentType,
                ...(label ? { label } : {}),
            },
            body: nativeFormData,
        });
    }

    /** DELETE /api/v1/tiers/{tierId}/documents/{docId} — delete a document */
    public static deleteDocument(tierId: string, docId: string): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/tiers/{tierId}/documents/{docId}',
            path: { tierId, docId },
        });
    }
}

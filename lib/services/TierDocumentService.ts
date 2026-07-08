import { OpenAPI } from '@/lib/generated/core/OpenAPI';
import { request as __request } from '@/lib/generated/core/request';
import { unwrap } from '@/lib/api-envelope';

export type TierDocumentType =
    | 'REGISTRE_COMMERCE'
    | 'STATUTS'
    | 'CARTE_CONTRIBUABLE'
    | 'POUVOIR_SIGNATAIRE'
    | 'CONTRAT'
    | 'BILAN_FINANCIER'
    | 'IDENTIFICATION'
    | 'AUTRE';

export type KycDocumentType = 'ID_CARD' | 'PASSPORT' | 'DRIVER_LICENSE' | 'RESIDENCE_PERMIT';

export type DocumentVerificationStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED';

export const TIER_DOCUMENT_TYPE_LABELS: Record<TierDocumentType, string> = {
    REGISTRE_COMMERCE: 'Registre de Commerce',
    STATUTS: "Statuts de l'Entreprise",
    CARTE_CONTRIBUABLE: 'Carte de Contribuable',
    POUVOIR_SIGNATAIRE: 'Pouvoir Signataire',
    CONTRAT: 'Contrat',
    BILAN_FINANCIER: 'Bilan Financier',
    IDENTIFICATION: "Pièce d'Identité",
    AUTRE: 'Autre',
};

export const KYC_DOCUMENT_TYPE_LABELS: Record<KycDocumentType, string> = {
    ID_CARD: "Carte d'identité",
    PASSPORT: 'Passeport',
    DRIVER_LICENSE: 'Permis de conduire',
    RESIDENCE_PERMIT: 'Titre de séjour',
};

export interface TierDocument {
    id: string;
    tierId: string;
    documentType: TierDocumentType;
    label?: string;
    storedFileId: string;
    verificationStatus?: DocumentVerificationStatus;
    uploadedBy?: string;
    uploadedAt?: string;
    file?: {
        id: string;
        originalFilename: string;
        contentType: string;
        size: number;
        url?: string;
        publicUrl?: string;
        analysisStatus?: DocumentVerificationStatus;
    };
}

function normalizeDocument(raw: any): TierDocument {
    const file = raw?.file ?? {};
    const verificationStatus =
        raw?.verificationStatus ??
        file?.analysisStatus ??
        file?.verificationStatus ??
        undefined;
    const storedFileId = raw?.storedFileId ?? file?.id ?? '';
    const publicUrl = file?.publicUrl ?? file?.url ?? (storedFileId ? `/api/files/${storedFileId}` : undefined);
    return {
        id: raw?.id ?? '',
        tierId: raw?.tierId ?? '',
        documentType: raw?.documentType,
        label: raw?.label,
        storedFileId,
        verificationStatus,
        uploadedBy: raw?.uploadedBy,
        uploadedAt: raw?.uploadedAt,
        file: storedFileId
            ? {
                  id: file?.id ?? storedFileId,
                  originalFilename: file?.originalFilename ?? file?.fileName ?? raw?.label ?? 'document',
                  contentType: file?.contentType ?? 'application/octet-stream',
                  size: Number(file?.size ?? 0),
                  url: publicUrl,
                  publicUrl,
                  analysisStatus: file?.analysisStatus ?? verificationStatus,
              }
            : undefined,
    };
}

/**
 * Documents justificatifs tiers — contrats S3 (file-core + VerifID pour IDENTIFICATION).
 */
export class TierDocumentService {
    public static async listDocuments(tierId: string): Promise<TierDocument[]> {
        const result = await __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/tiers/{tierId}/documents',
            path: { tierId },
        });
        const docs = unwrap<any[]>(result);
        return Array.isArray(docs) ? docs.map(normalizeDocument) : [];
    }

    public static async uploadDocument(
        tierId: string,
        file: File,
        documentType: TierDocumentType,
        label?: string,
        kycDocumentType?: KycDocumentType,
    ): Promise<TierDocument> {
        const result = await __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/tiers/{tierId}/documents',
            path: { tierId },
            query: {
                documentType,
                label,
                ...(documentType === 'IDENTIFICATION' && kycDocumentType
                    ? { kycDocumentType }
                    : {}),
            },
            formData: { file },
            mediaType: 'multipart/form-data',
        });
        return normalizeDocument(unwrap<any>(result));
    }

    public static async deleteDocument(tierId: string, docId: string): Promise<void> {
        await __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/tiers/{tierId}/documents/{documentId}',
            path: { tierId, documentId: docId },
        });
    }
}

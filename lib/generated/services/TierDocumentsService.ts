/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TierDocument } from '../models/TierDocument';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TierDocumentsService {
    /**
     * Lister les documents d'un tiers
     * @returns TierDocument OK
     * @throws ApiError
     */
    public static listDocuments({
        tierId,
    }: {
        tierId: string,
    }): CancelablePromise<Array<TierDocument>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/tiers/{tierId}/documents',
            path: {
                'tierId': tierId,
            },
        });
    }
    /**
     * Uploader un document pour un tiers
     * Attache un document justificatif (PDF, image, etc.) à la fiche du tiers.
     * @returns TierDocument Created
     * @throws ApiError
     */
    public static uploadDocument({
        tierId,
        xTenantId,
        documentType,
        xUserId,
        label,
        formData,
    }: {
        tierId: string,
        xTenantId: string,
        /**
         * Type de document
         */
        documentType: 'REGISTRE_COMMERCE' | 'STATUTS' | 'CARTE_CONTRIBUABLE' | 'POUVOIR_SIGNATAIRE' | 'CONTRAT' | 'BILAN_FINANCIER' | 'IDENTIFICATION' | 'AUTRE',
        xUserId?: string,
        /**
         * Libellé optionnel
         */
        label?: string,
        formData?: {
            file: Blob;
        },
    }): CancelablePromise<TierDocument> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/tiers/{tierId}/documents',
            path: {
                'tierId': tierId,
            },
            headers: {
                'X-Tenant-Id': xTenantId,
                'X-User-Id': xUserId,
            },
            query: {
                'documentType': documentType,
                'label': label,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Supprimer un document
     * @returns void
     * @throws ApiError
     */
    public static deleteDocument({
        tierId,
        documentId,
    }: {
        tierId: string,
        documentId: string,
    }): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/tiers/{tierId}/documents/{documentId}',
            path: {
                'tierId': tierId,
                'documentId': documentId,
            },
        });
    }
}

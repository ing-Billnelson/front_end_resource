/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TierImportResult } from '../models/TierImportResult';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TierBulkImportService {
    /**
     * Importer des tiers depuis un fichier CSV ou XLSX
     * Crée en masse des tiers (clients, fournisseurs, prospects ou commerciaux) à partir d'un fichier tabulaire.
     * @returns TierImportResult Import terminé (même si certaines lignes ont échoué)
     * @throws ApiError
     */
    public static importTiers({
        xTenantId,
        type,
        formData,
    }: {
        xTenantId: string,
        /**
         * Type de tiers à créer
         */
        type: 'CUSTOMER' | 'SUPPLIER' | 'PROSPECT' | 'SALESAGENT',
        formData?: {
            file: Blob;
        },
    }): CancelablePromise<TierImportResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/tiers/import',
            headers: {
                'X-Tenant-Id': xTenantId,
            },
            query: {
                'type': type,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * Télécharger un modèle CSV vide
     * Retourne un fichier CSV avec les en-têtes correspondant au type de tiers choisi.
     * @returns any Template CSV
     * @throws ApiError
     */
    public static downloadTemplate({
        type,
    }: {
        /**
         * Type de tiers
         */
        type: 'CUSTOMER' | 'SUPPLIER' | 'PROSPECT' | 'SALESAGENT',
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/tiers/import/template',
            query: {
                'type': type,
            },
        });
    }
}

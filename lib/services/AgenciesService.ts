import type { Agency } from '../models/Agency';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export type CreateAgencyRequest = {
    name: string;
    type?: 'HQ' | 'WAREHOUSE' | 'POS' | 'OFFICE';
    isHeadquarter?: boolean;
    address?: string;
    city?: string;
    country?: string;
    timezone?: string;
    phone?: string;
    email?: string;
    description?: string;
    latitude?: number;
    longitude?: number;
};

export type UpdateAgencyRequest = {
    name?: string;
    shortName?: string;
    type?: 'HQ' | 'WAREHOUSE' | 'POS' | 'OFFICE';
    address?: string;
    city?: string;
    country?: string;
    timezone?: string;
    phone?: string;
    email?: string;
    description?: string;
    isHeadquarter?: boolean;
};

export class AgenciesService {

    /** GET /api/v1/agencies?type= — liste toutes les agences, filtre optionnel par type */
    public static getAgencies(type?: string): CancelablePromise<Array<Agency>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agencies',
            query: type ? { type } : undefined,
        });
    }

    /** GET /api/v1/agencies/active */
    public static getActiveAgencies(): CancelablePromise<Array<Agency>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agencies/active',
        });
    }

    /** GET /api/v1/agencies/warehouses */
    public static getAllWarehouses(): CancelablePromise<Array<Agency>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agencies/warehouses',
        });
    }

    /** GET /api/v1/agencies/headquarter */
    public static getHeadquarter(): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agencies/headquarter',
            errors: { 404: 'Aucun siège social défini' },
        });
    }

    /** GET /api/v1/agencies/by-city?city= */
    public static getByCity(city: string): CancelablePromise<Array<Agency>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agencies/by-city',
            query: { city },
        });
    }

    /** GET /api/v1/agencies/{id} */
    public static getAgencyById(id: string): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agencies/{id}',
            path: { id },
            errors: { 404: 'Agence introuvable' },
        });
    }

    /** POST /api/v1/agencies — crée une agence (201) */
    public static createAgency(
        requestBody: CreateAgencyRequest,
    ): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/agencies',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                403: "Plan de l'utilisateur insuffisant",
                409: 'Un siège social existe déjà',
            },
        });
    }

    /** PUT /api/v1/agencies/{id} — mise à jour partielle */
    public static updateAgency(
        id: string,
        requestBody: UpdateAgencyRequest,
    ): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/agencies/{id}',
            path: { id },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /** PATCH /api/v1/agencies/{id}/activate */
    public static activateAgency(id: string): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/agencies/{id}/activate',
            path: { id },
        });
    }

    /** PATCH /api/v1/agencies/{id}/deactivate */
    public static deactivateAgency(id: string): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/agencies/{id}/deactivate',
            path: { id },
        });
    }

    /** DELETE /api/v1/agencies/{id} (204) */
    public static deleteAgency(id: string): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/agencies/{id}',
            path: { id },
            errors: { 409: 'Impossible de supprimer (HQ ou stock existant)' },
        });
    }

    // ── Alias entrepôt via /warehouses ──────────────────────────────────────

    /** POST /warehouses — raccourci création entrepôt */
    public static createWarehouse(
        requestBody: CreateAgencyRequest,
    ): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/warehouses',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateActionRequest } from '../models/CreateActionRequest';
import type { CrmAction } from '../models/CrmAction';
import type { UpdateActionRequest } from '../models/UpdateActionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CrmActionsService {
    /**
     * Lister les actions — par tiers ou par utilisateur assigné
     * @returns CrmAction OK
     * @throws ApiError
     */
    public static list11({
        xTenantId,
        entityId,
        entityType,
        assignedTo,
        status,
    }: {
        xTenantId: string,
        entityId?: string,
        entityType?: string,
        assignedTo?: string,
        status?: string,
    }): CancelablePromise<Array<CrmAction>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/actions',
            headers: {
                'X-Tenant-Id': xTenantId,
            },
            query: {
                'entityId': entityId,
                'entityType': entityType,
                'assignedTo': assignedTo,
                'status': status,
            },
        });
    }
    /**
     * Créer une action CRM
     * @returns CrmAction Created
     * @throws ApiError
     */
    public static create11({
        xTenantId,
        requestBody,
    }: {
        xTenantId: string,
        requestBody: CreateActionRequest,
    }): CancelablePromise<CrmAction> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/actions',
            headers: {
                'X-Tenant-Id': xTenantId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Détail d'une action
     * @returns CrmAction OK
     * @throws ApiError
     */
    public static findById2({
        id,
    }: {
        id: string,
    }): CancelablePromise<CrmAction> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/actions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Supprimer une action
     * @returns void
     * @throws ApiError
     */
    public static delete8({
        id,
    }: {
        id: string,
    }): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/actions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Modifier une action (statut, date, note…)
     * @returns CrmAction OK
     * @throws ApiError
     */
    public static update10({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateActionRequest,
    }): CancelablePromise<CrmAction> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/actions/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

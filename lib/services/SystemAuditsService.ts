/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PageResponseSystemAudit } from '../models/PageResponseSystemAudit';
import type { SystemAudit } from '../models/SystemAudit';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SystemAuditsService {
    /**
     * Consulter l'activité de l'organisation avec filtres et pagination
     * Récupère les actions effectuées au sein de l'organisation courante, avec filtres optionnels.
     * @param action Filtrer par type d'action (ex: USER_LOGIN)
     * @param userId Filtrer par utilisateur (UUID)
     * @param from Date de début (ISO 8601)
     * @param to Date de fin (ISO 8601)
     * @param page Page number (0-based)
     * @param size Page size
     * @param entityType Filtre par type d'entité
     * @returns PageResponseSystemAudit OK
     * @throws ApiError
     */
    public static getOrganizationActivity(
        action?: string,
        userId?: string,
        from?: string,
        to?: string,
        page?: number,
        size: number = 50,
        entityType?: 'CUSTOMER' | 'SUPPLIER' | 'EMPLOYEE' | 'ORGANIZATION',
    ): CancelablePromise<PageResponseSystemAudit> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/system-audits/organization',
            query: {
                'action': action,
                'userId': userId,
                'from': from,
                'to': to,
                'page': page,
                'size': size,
                'entityType': entityType,
            },
        });
    }
    /**
     * Consulter mon activité récente
     * Récupère les dernières actions effectuées par l'utilisateur connecté.
     * @param limit Nombre maximum d'entrées à retourner
     * @returns SystemAudit OK
     * @throws ApiError
     */
    public static getMyActivity(
        limit: number = 50,
    ): CancelablePromise<Array<SystemAudit>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/system-audits/me',
            query: {
                'limit': limit,
            },
        });
    }
}

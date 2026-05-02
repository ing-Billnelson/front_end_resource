/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PageResponseSystemAudit } from '../models/PageResponseSystemAudit';
import type { SystemAudit } from '../models/SystemAudit';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export type AuditFilters = {
    action?: string;
    userId?: string;
    from?: string;   // ISO date string e.g. "2025-01-01"
    to?: string;     // ISO date string e.g. "2025-12-31"
    page?: number;
    size?: number;
};

export class SystemAuditsService {
    /** GET /system-audits/organization — activité de l'organisation avec filtres et pagination */
    public static getOrganizationActivity(
        filters: AuditFilters = {},
    ): CancelablePromise<Array<SystemAudit>> {
        const { action, userId, from, to, page = 0, size = 100 } = filters;
        return __request(OpenAPI, {
            method: 'GET',
            url: '/system-audits/organization',
            query: {
                ...(action ? { action } : {}),
                ...(userId ? { userId } : {}),
                ...(from   ? { from }   : {}),
                ...(to     ? { to }     : {}),
                page,
                size,
            },
        });
    }

    /** GET /system-audits/me — activité personnelle de l'utilisateur connecté */
    public static getMyActivity(
        limit: number = 50,
    ): CancelablePromise<Array<SystemAudit>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/system-audits/me',
            query: { limit },
        });
    }
}

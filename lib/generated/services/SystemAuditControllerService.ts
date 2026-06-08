/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAuditPage } from '../models/ApiResponseAuditPage';
import type { ApiResponseIntegrityReport } from '../models/ApiResponseIntegrityReport';
import type { ApiResponseListSystemAuditResponse } from '../models/ApiResponseListSystemAuditResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SystemAuditControllerService {
    /**
     * @returns ApiResponseListSystemAuditResponse OK
     * @throws ApiError
     */
    public static getOrganizationActivity({
        limit = 50,
    }: {
        limit?: number,
    }): CancelablePromise<ApiResponseListSystemAuditResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/system-audits/organization',
            query: {
                'limit': limit,
            },
        });
    }
    /**
     * @returns ApiResponseAuditPage OK
     * @throws ApiError
     */
    public static searchOrganizationActivity({
        action,
        actorUserId,
        from,
        to,
        page,
        size = 50,
        organizationId,
    }: {
        action?: string,
        actorUserId?: string,
        from?: string,
        to?: string,
        page?: number,
        size?: number,
        organizationId?: string,
    }): CancelablePromise<ApiResponseAuditPage> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/system-audits/organization/search',
            query: {
                'action': action,
                'actorUserId': actorUserId,
                'from': from,
                'to': to,
                'page': page,
                'size': size,
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseListSystemAuditResponse OK
     * @throws ApiError
     */
    public static getMyActivity({
        limit = 50,
    }: {
        limit?: number,
    }): CancelablePromise<ApiResponseListSystemAuditResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/system-audits/me',
            query: {
                'limit': limit,
            },
        });
    }
    /**
     * @returns ApiResponseIntegrityReport OK
     * @throws ApiError
     */
    public static verifyIntegrity({
        from,
        to,
        maxScan = 1000,
        organizationId,
    }: {
        from?: string,
        to?: string,
        maxScan?: number,
        organizationId?: string,
    }): CancelablePromise<ApiResponseIntegrityReport> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/system-audits/integrity-check',
            query: {
                'from': from,
                'to': to,
                'maxScan': maxScan,
                'organizationId': organizationId,
            },
        });
    }
}

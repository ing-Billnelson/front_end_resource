/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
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
}

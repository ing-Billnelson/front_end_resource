/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListOperationalResponsibilityResponse } from '../models/ApiResponseListOperationalResponsibilityResponse';
import type { ApiResponseOperationalResponsibilityResponse } from '../models/ApiResponseOperationalResponsibilityResponse';
import type { ApiResponseOperationalSiteProfileResponse } from '../models/ApiResponseOperationalSiteProfileResponse';
import type { ApiResponseOperationalSiteReadinessView } from '../models/ApiResponseOperationalSiteReadinessView';
import type { AssignOperationalResponsibilityRequest } from '../models/AssignOperationalResponsibilityRequest';
import type { UpsertOperationalSiteProfileRequest } from '../models/UpsertOperationalSiteProfileRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OperationalSiteGovernanceControllerService {
    /**
     * @returns ApiResponseOperationalSiteProfileResponse OK
     * @throws ApiError
     */
    public static getSiteProfile({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId: string,
    }): CancelablePromise<ApiResponseOperationalSiteProfileResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/operational-site-profile',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseOperationalSiteProfileResponse OK
     * @throws ApiError
     */
    public static upsertSiteProfile({
        organizationId,
        agencyId,
        requestBody,
    }: {
        organizationId: string,
        agencyId: string,
        requestBody: UpsertOperationalSiteProfileRequest,
    }): CancelablePromise<ApiResponseOperationalSiteProfileResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/operational-site-profile',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListOperationalResponsibilityResponse OK
     * @throws ApiError
     */
    public static listResponsibilities({
        organizationId,
        agencyId,
        physicalSpaceId,
    }: {
        organizationId: string,
        agencyId: string,
        physicalSpaceId?: string,
    }): CancelablePromise<ApiResponseListOperationalResponsibilityResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/operational-responsibilities',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            query: {
                'physicalSpaceId': physicalSpaceId,
            },
        });
    }
    /**
     * @returns ApiResponseOperationalResponsibilityResponse OK
     * @throws ApiError
     */
    public static assignResponsibility({
        organizationId,
        agencyId,
        requestBody,
    }: {
        organizationId: string,
        agencyId: string,
        requestBody: AssignOperationalResponsibilityRequest,
    }): CancelablePromise<ApiResponseOperationalResponsibilityResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/operational-responsibilities',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseOperationalSiteReadinessView OK
     * @throws ApiError
     */
    public static readiness({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId: string,
    }): CancelablePromise<ApiResponseOperationalSiteReadinessView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/operational-site-readiness',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListOrganizationResponse } from '../models/ApiResponseListOrganizationResponse';
import type { ApiResponseListOrganizationSearchResponse } from '../models/ApiResponseListOrganizationSearchResponse';
import type { ApiResponseOrganizationResponse } from '../models/ApiResponseOrganizationResponse';
import type { CreateOrganizationRequest } from '../models/CreateOrganizationRequest';
import type { GovernanceActionRequest } from '../models/GovernanceActionRequest';
import type { UpdateOrganizationRequest } from '../models/UpdateOrganizationRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OrganizationControllerService {
    /**
     * @returns ApiResponseListOrganizationResponse OK
     * @throws ApiError
     */
    public static listOrganizations(): CancelablePromise<ApiResponseListOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations',
        });
    }
    /**
     * @returns ApiResponseOrganizationResponse OK
     * @throws ApiError
     */
    public static createOrganization({
        requestBody,
    }: {
        requestBody: CreateOrganizationRequest,
    }): CancelablePromise<ApiResponseOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseOrganizationResponse OK
     * @throws ApiError
     */
    public static transferOwnership({
        organizationId,
        newOwnerId,
    }: {
        organizationId: string,
        newOwnerId: string,
    }): CancelablePromise<ApiResponseOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/transfer/{newOwnerId}',
            path: {
                'organizationId': organizationId,
                'newOwnerId': newOwnerId,
            },
        });
    }
    /**
     * @returns ApiResponseOrganizationResponse OK
     * @throws ApiError
     */
    public static suspendOrganization({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: GovernanceActionRequest,
    }): CancelablePromise<ApiResponseOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/suspend',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseOrganizationResponse OK
     * @throws ApiError
     */
    public static reopenOrganization({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: GovernanceActionRequest,
    }): CancelablePromise<ApiResponseOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/reopen',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseOrganizationResponse OK
     * @throws ApiError
     */
    public static rejectOrganization({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: GovernanceActionRequest,
    }): CancelablePromise<ApiResponseOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/reject',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseOrganizationResponse OK
     * @throws ApiError
     */
    public static closeOrganization({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: GovernanceActionRequest,
    }): CancelablePromise<ApiResponseOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/close',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseOrganizationResponse OK
     * @throws ApiError
     */
    public static approveOrganization({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: GovernanceActionRequest,
    }): CancelablePromise<ApiResponseOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/approve',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseOrganizationResponse OK
     * @throws ApiError
     */
    public static getOrganization({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseOrganizationResponse OK
     * @throws ApiError
     */
    public static updateOrganization({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: UpdateOrganizationRequest,
    }): CancelablePromise<ApiResponseOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/organizations/{organizationId}',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListOrganizationSearchResponse OK
     * @throws ApiError
     */
    public static searchOrganizations({
        q,
        organizationType,
    }: {
        q: string,
        organizationType?: string,
    }): CancelablePromise<ApiResponseListOrganizationSearchResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/search',
            query: {
                'q': q,
                'organizationType': organizationType,
            },
        });
    }
    /**
     * @returns ApiResponseListOrganizationResponse OK
     * @throws ApiError
     */
    public static listMyOrganizations(): CancelablePromise<ApiResponseListOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/my',
        });
    }
}

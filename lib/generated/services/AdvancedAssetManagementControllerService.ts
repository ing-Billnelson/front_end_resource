/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAdvancedAssetOverview } from '../models/ApiResponseAdvancedAssetOverview';
import type { ApiResponseAssetProfileResponse } from '../models/ApiResponseAssetProfileResponse';
import type { ApiResponseListAssetProfileResponse } from '../models/ApiResponseListAssetProfileResponse';
import type { RetireAssetRequest } from '../models/RetireAssetRequest';
import type { UpsertAssetProfileRequest } from '../models/UpsertAssetProfileRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AdvancedAssetManagementControllerService {
    /**
     * @returns ApiResponseAssetProfileResponse OK
     * @throws ApiError
     */
    public static getProfile({
        resourceId,
    }: {
        resourceId: string,
    }): CancelablePromise<ApiResponseAssetProfileResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/resources/{resourceId}/asset-profile',
            path: {
                'resourceId': resourceId,
            },
        });
    }
    /**
     * @returns ApiResponseAssetProfileResponse OK
     * @throws ApiError
     */
    public static upsertProfile({
        resourceId,
        requestBody,
    }: {
        resourceId: string,
        requestBody: UpsertAssetProfileRequest,
    }): CancelablePromise<ApiResponseAssetProfileResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/resources/{resourceId}/asset-profile',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAssetProfileResponse OK
     * @throws ApiError
     */
    public static retireAsset({
        resourceId,
        requestBody,
    }: {
        resourceId: string,
        requestBody: RetireAssetRequest,
    }): CancelablePromise<ApiResponseAssetProfileResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/resources/{resourceId}/retire',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAssetProfileResponse OK
     * @throws ApiError
     */
    public static organizationAssets({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListAssetProfileResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/advanced-assets',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseAdvancedAssetOverview OK
     * @throws ApiError
     */
    public static overview({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseAdvancedAssetOverview> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/advanced-assets/overview',
            path: {
                'organizationId': organizationId,
            },
        });
    }
}

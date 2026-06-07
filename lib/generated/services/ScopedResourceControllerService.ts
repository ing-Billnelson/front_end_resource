/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AgencyScopedResourceRequest } from '../models/AgencyScopedResourceRequest';
import type { ApiResponseListMaterialResourceResponse } from '../models/ApiResponseListMaterialResourceResponse';
import type { ApiResponseListMaterialResourceSearchResponse } from '../models/ApiResponseListMaterialResourceSearchResponse';
import type { ApiResponseMaterialResourceResponse } from '../models/ApiResponseMaterialResourceResponse';
import type { OrganizationScopedResourceRequest } from '../models/OrganizationScopedResourceRequest';
import type { WarehouseScopedResourceRequest } from '../models/WarehouseScopedResourceRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ScopedResourceControllerService {
    /**
     * @returns ApiResponseListMaterialResourceResponse OK
     * @throws ApiError
     */
    public static listWarehouseResources({
        warehouseId,
        category,
        status,
    }: {
        warehouseId: string,
        category?: string,
        status?: string,
    }): CancelablePromise<ApiResponseListMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/warehouses/{warehouseId}/resources',
            path: {
                'warehouseId': warehouseId,
            },
            query: {
                'category': category,
                'status': status,
            },
        });
    }
    /**
     * @returns ApiResponseMaterialResourceResponse OK
     * @throws ApiError
     */
    public static registerWarehouseResource({
        warehouseId,
        requestBody,
    }: {
        warehouseId: string,
        requestBody: WarehouseScopedResourceRequest,
    }): CancelablePromise<ApiResponseMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/warehouses/{warehouseId}/resources',
            path: {
                'warehouseId': warehouseId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListMaterialResourceResponse OK
     * @throws ApiError
     */
    public static listOrganizationResources({
        organizationId,
        category,
        status,
    }: {
        organizationId: string,
        category?: string,
        status?: string,
    }): CancelablePromise<ApiResponseListMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/resources',
            path: {
                'organizationId': organizationId,
            },
            query: {
                'category': category,
                'status': status,
            },
        });
    }
    /**
     * @returns ApiResponseMaterialResourceResponse OK
     * @throws ApiError
     */
    public static registerOrganizationResource({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: OrganizationScopedResourceRequest,
    }): CancelablePromise<ApiResponseMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/resources',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListMaterialResourceResponse OK
     * @throws ApiError
     */
    public static listAgencyResources({
        organizationId,
        agencyId,
        category,
        status,
    }: {
        organizationId: string,
        agencyId: string,
        category?: string,
        status?: string,
    }): CancelablePromise<ApiResponseListMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/resources',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            query: {
                'category': category,
                'status': status,
            },
        });
    }
    /**
     * @returns ApiResponseMaterialResourceResponse OK
     * @throws ApiError
     */
    public static registerAgencyResource({
        organizationId,
        agencyId,
        requestBody,
    }: {
        organizationId: string,
        agencyId: string,
        requestBody: AgencyScopedResourceRequest,
    }): CancelablePromise<ApiResponseMaterialResourceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/resources',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListMaterialResourceSearchResponse OK
     * @throws ApiError
     */
    public static searchWarehouseResources({
        warehouseId,
        q,
        category,
        status,
    }: {
        warehouseId: string,
        q: string,
        category?: string,
        status?: string,
    }): CancelablePromise<ApiResponseListMaterialResourceSearchResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/warehouses/{warehouseId}/resources/search',
            path: {
                'warehouseId': warehouseId,
            },
            query: {
                'q': q,
                'category': category,
                'status': status,
            },
        });
    }
    /**
     * @returns ApiResponseListMaterialResourceSearchResponse OK
     * @throws ApiError
     */
    public static searchOrganizationResources({
        organizationId,
        q,
        category,
        status,
    }: {
        organizationId: string,
        q: string,
        category?: string,
        status?: string,
    }): CancelablePromise<ApiResponseListMaterialResourceSearchResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/resources/search',
            path: {
                'organizationId': organizationId,
            },
            query: {
                'q': q,
                'category': category,
                'status': status,
            },
        });
    }
    /**
     * @returns ApiResponseListMaterialResourceSearchResponse OK
     * @throws ApiError
     */
    public static searchAgencyResources({
        organizationId,
        agencyId,
        q,
        category,
        status,
    }: {
        organizationId: string,
        agencyId: string,
        q: string,
        category?: string,
        status?: string,
    }): CancelablePromise<ApiResponseListMaterialResourceSearchResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/resources/search',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            query: {
                'q': q,
                'category': category,
                'status': status,
            },
        });
    }
}

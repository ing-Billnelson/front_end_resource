/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseInventorySessionResponse } from '../models/ApiResponseInventorySessionResponse';
import type { ApiResponseListInventorySessionResponse } from '../models/ApiResponseListInventorySessionResponse';
import type { CreateInventorySessionRequest } from '../models/CreateInventorySessionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class InventorySessionControllerService {
    /**
     * @returns ApiResponseInventorySessionResponse OK
     * @throws ApiError
     */
    public static validate({
        inventoryId,
    }: {
        inventoryId: string,
    }): CancelablePromise<ApiResponseInventorySessionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventory/sessions/{inventoryId}/validate',
            path: {
                'inventoryId': inventoryId,
            },
        });
    }
    /**
     * @returns ApiResponseInventorySessionResponse OK
     * @throws ApiError
     */
    public static validate1({
        inventoryId,
    }: {
        inventoryId: string,
    }): CancelablePromise<ApiResponseInventorySessionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventories/{inventoryId}/validate',
            path: {
                'inventoryId': inventoryId,
            },
        });
    }
    /**
     * @returns ApiResponseListInventorySessionResponse OK
     * @throws ApiError
     */
    public static list7({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListInventorySessionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/inventory/sessions',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseInventorySessionResponse OK
     * @throws ApiError
     */
    public static create7({
        requestBody,
    }: {
        requestBody: CreateInventorySessionRequest,
    }): CancelablePromise<ApiResponseInventorySessionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventory/sessions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListInventorySessionResponse OK
     * @throws ApiError
     */
    public static list8({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListInventorySessionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/inventories',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseInventorySessionResponse OK
     * @throws ApiError
     */
    public static create8({
        requestBody,
    }: {
        requestBody: CreateInventorySessionRequest,
    }): CancelablePromise<ApiResponseInventorySessionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventories',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

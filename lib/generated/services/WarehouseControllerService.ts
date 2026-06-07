/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAgencyResponse } from '../models/ApiResponseAgencyResponse';
import type { ApiResponseListAgencyResponse } from '../models/ApiResponseListAgencyResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateAgencyRequest } from '../models/CreateAgencyRequest';
import type { UpdateWarehouseRequest } from '../models/UpdateWarehouseRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WarehouseControllerService {
    /**
     * @returns ApiResponseListAgencyResponse OK
     * @throws ApiError
     */
    public static listWarehouses(): CancelablePromise<ApiResponseListAgencyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/warehouses',
        });
    }
    /**
     * @returns ApiResponseAgencyResponse OK
     * @throws ApiError
     */
    public static createWarehouse({
        requestBody,
    }: {
        requestBody: CreateAgencyRequest,
    }): CancelablePromise<ApiResponseAgencyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/warehouses',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteWarehouse({
        warehouseId,
    }: {
        warehouseId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/warehouses/{warehouseId}',
            path: {
                'warehouseId': warehouseId,
            },
        });
    }
    /**
     * @returns ApiResponseAgencyResponse OK
     * @throws ApiError
     */
    public static updateWarehouse({
        warehouseId,
        requestBody,
    }: {
        warehouseId: string,
        requestBody: UpdateWarehouseRequest,
    }): CancelablePromise<ApiResponseAgencyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/warehouses/{warehouseId}',
            path: {
                'warehouseId': warehouseId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

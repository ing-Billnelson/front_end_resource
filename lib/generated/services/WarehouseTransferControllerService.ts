/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListWarehouseTransferResponse } from '../models/ApiResponseListWarehouseTransferResponse';
import type { ApiResponseWarehouseTransferResponse } from '../models/ApiResponseWarehouseTransferResponse';
import type { CreateWarehouseTransferRequest } from '../models/CreateWarehouseTransferRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WarehouseTransferControllerService {
    /**
     * @returns ApiResponseListWarehouseTransferResponse OK
     * @throws ApiError
     */
    public static list16({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListWarehouseTransferResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/inventory/transfers',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseWarehouseTransferResponse OK
     * @throws ApiError
     */
    public static create20({
        requestBody,
    }: {
        requestBody: CreateWarehouseTransferRequest,
    }): CancelablePromise<ApiResponseWarehouseTransferResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventory/transfers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseWarehouseTransferResponse OK
     * @throws ApiError
     */
    public static complete({
        transferId,
    }: {
        transferId: string,
    }): CancelablePromise<ApiResponseWarehouseTransferResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventory/transfers/{transferId}/complete',
            path: {
                'transferId': transferId,
            },
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAddressResponse } from '../models/ApiResponseAddressResponse';
import type { ApiResponseListAddressResponse } from '../models/ApiResponseListAddressResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateAddressRequest } from '../models/CreateAddressRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AddressControllerService {
    /**
     * @returns ApiResponseListAddressResponse OK
     * @throws ApiError
     */
    public static listAddresses2({
        xTenantId,
        addressableType,
        addressableId,
    }: {
        xTenantId: string,
        addressableType: 'ACTOR' | 'ORGANIZATION' | 'AGENCY' | 'THIRD_PARTY' | 'RESOURCE',
        addressableId: string,
    }): CancelablePromise<ApiResponseListAddressResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/addresses',
            headers: {
                'X-Tenant-Id': xTenantId,
            },
            query: {
                'addressableType': addressableType,
                'addressableId': addressableId,
            },
        });
    }
    /**
     * @returns ApiResponseAddressResponse OK
     * @throws ApiError
     */
    public static createAddress2({
        xTenantId,
        requestBody,
    }: {
        xTenantId: string,
        requestBody: CreateAddressRequest,
    }): CancelablePromise<ApiResponseAddressResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/addresses',
            headers: {
                'X-Tenant-Id': xTenantId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteAddress2({
        xTenantId,
        addressId,
    }: {
        xTenantId: string,
        addressId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/addresses/{addressId}',
            path: {
                'addressId': addressId,
            },
            headers: {
                'X-Tenant-Id': xTenantId,
            },
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseClientApplicationResponse } from '../models/ApiResponseClientApplicationResponse';
import type { ApiResponseListClientApplicationResponse } from '../models/ApiResponseListClientApplicationResponse';
import type { ApiResponseProvisionedClientApplicationResponse } from '../models/ApiResponseProvisionedClientApplicationResponse';
import type { CreateClientApplicationRequest } from '../models/CreateClientApplicationRequest';
import type { RotateClientApplicationSecretRequest } from '../models/RotateClientApplicationSecretRequest';
import type { UpdateClientApplicationRequest } from '../models/UpdateClientApplicationRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ClientApplicationControllerService {
    /**
     * @returns ApiResponseListClientApplicationResponse OK
     * @throws ApiError
     */
    public static list16(): CancelablePromise<ApiResponseListClientApplicationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/client-applications',
        });
    }
    /**
     * @returns ApiResponseProvisionedClientApplicationResponse OK
     * @throws ApiError
     */
    public static create22({
        requestBody,
    }: {
        requestBody: CreateClientApplicationRequest,
    }): CancelablePromise<ApiResponseProvisionedClientApplicationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/client-applications',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseProvisionedClientApplicationResponse OK
     * @throws ApiError
     */
    public static rotateSecret({
        clientApplicationId,
        requestBody,
    }: {
        clientApplicationId: string,
        requestBody?: RotateClientApplicationSecretRequest,
    }): CancelablePromise<ApiResponseProvisionedClientApplicationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/client-applications/{clientApplicationId}/rotate-secret',
            path: {
                'clientApplicationId': clientApplicationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseClientApplicationResponse OK
     * @throws ApiError
     */
    public static revoke({
        clientApplicationId,
    }: {
        clientApplicationId: string,
    }): CancelablePromise<ApiResponseClientApplicationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/client-applications/{clientApplicationId}/revoke',
            path: {
                'clientApplicationId': clientApplicationId,
            },
        });
    }
    /**
     * @returns ApiResponseClientApplicationResponse OK
     * @throws ApiError
     */
    public static update13({
        clientApplicationId,
        requestBody,
    }: {
        clientApplicationId: string,
        requestBody: UpdateClientApplicationRequest,
    }): CancelablePromise<ApiResponseClientApplicationResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/client-applications/{clientApplicationId}',
            path: {
                'clientApplicationId': clientApplicationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListProductTransformationResponse } from '../models/ApiResponseListProductTransformationResponse';
import type { ApiResponseProductTransformationResponse } from '../models/ApiResponseProductTransformationResponse';
import type { RecordTransformationRequest } from '../models/RecordTransformationRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProductTransformationControllerService {
    /**
     * @returns ApiResponseListProductTransformationResponse OK
     * @throws ApiError
     */
    public static list15({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId: string,
    }): CancelablePromise<ApiResponseListProductTransformationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/inventory/transformations',
            query: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseProductTransformationResponse OK
     * @throws ApiError
     */
    public static create19({
        requestBody,
    }: {
        requestBody: RecordTransformationRequest,
    }): CancelablePromise<ApiResponseProductTransformationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventory/transformations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseProductTransformationResponse OK
     * @throws ApiError
     */
    public static validate2({
        transformationId,
    }: {
        transformationId: string,
    }): CancelablePromise<ApiResponseProductTransformationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/inventory/transformations/{transformationId}/validate',
            path: {
                'transformationId': transformationId,
            },
        });
    }
}

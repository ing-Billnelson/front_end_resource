/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListPointOfInterestResponse } from '../models/ApiResponseListPointOfInterestResponse';
import type { ApiResponsePointOfInterestResponse } from '../models/ApiResponsePointOfInterestResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreatePointOfInterestRequest } from '../models/CreatePointOfInterestRequest';
import type { LinkPointOfInterestRequest } from '../models/LinkPointOfInterestRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LegacyPointOfInterestControllerService {
    /**
     * @returns ApiResponseListPointOfInterestResponse OK
     * @throws ApiError
     */
    public static getAll({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListPointOfInterestResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/pois',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponsePointOfInterestResponse OK
     * @throws ApiError
     */
    public static create14({
        requestBody,
    }: {
        requestBody: CreatePointOfInterestRequest,
    }): CancelablePromise<ApiResponsePointOfInterestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/pois',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static link({
        requestBody,
    }: {
        requestBody: LinkPointOfInterestRequest,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/pois/link',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static unlink({
        agencyId,
        poiId,
    }: {
        agencyId: string,
        poiId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/pois/link',
            query: {
                'agencyId': agencyId,
                'poiId': poiId,
            },
        });
    }
}

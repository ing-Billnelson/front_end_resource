/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListPointOfInterestResponse } from '../models/ApiResponseListPointOfInterestResponse';
import type { ApiResponsePointOfInterestResponse } from '../models/ApiResponsePointOfInterestResponse';
import type { CreatePointOfInterestRequest } from '../models/CreatePointOfInterestRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PointOfInterestControllerService {
    /**
     * @returns ApiResponsePointOfInterestResponse OK
     * @throws ApiError
     */
    public static create18({
        requestBody,
    }: {
        requestBody: CreatePointOfInterestRequest,
    }): CancelablePromise<ApiResponsePointOfInterestResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/points-of-interest',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListPointOfInterestResponse OK
     * @throws ApiError
     */
    public static listByAgency({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId: string,
    }): CancelablePromise<ApiResponseListPointOfInterestResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/points-of-interest/{organizationId}/agencies/{agencyId}',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
}

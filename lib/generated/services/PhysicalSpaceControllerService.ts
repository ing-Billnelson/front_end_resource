/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListPhysicalSpaceResponse } from '../models/ApiResponseListPhysicalSpaceResponse';
import type { ApiResponsePhysicalSpaceResponse } from '../models/ApiResponsePhysicalSpaceResponse';
import type { CreatePhysicalSpaceRequest } from '../models/CreatePhysicalSpaceRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PhysicalSpaceControllerService {
    /**
     * @returns ApiResponseListPhysicalSpaceResponse OK
     * @throws ApiError
     */
    public static list14({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId: string,
    }): CancelablePromise<ApiResponseListPhysicalSpaceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/physical-spaces',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponsePhysicalSpaceResponse OK
     * @throws ApiError
     */
    public static create17({
        organizationId,
        agencyId,
        requestBody,
    }: {
        organizationId: string,
        agencyId: string,
        requestBody: CreatePhysicalSpaceRequest,
    }): CancelablePromise<ApiResponsePhysicalSpaceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/physical-spaces',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListPhysicalSpaceResponse OK
     * @throws ApiError
     */
    public static tree({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId: string,
    }): CancelablePromise<ApiResponseListPhysicalSpaceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/physical-spaces/tree',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
}

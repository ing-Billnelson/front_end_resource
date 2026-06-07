/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAgencyResponse } from '../models/ApiResponseAgencyResponse';
import type { ApiResponseListAgencyResponse } from '../models/ApiResponseListAgencyResponse';
import type { CreateAgencyRequest } from '../models/CreateAgencyRequest';
import type { GovernanceActionRequest } from '../models/GovernanceActionRequest';
import type { UpdateAgencyRequest } from '../models/UpdateAgencyRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AgencyControllerService {
    /**
     * @returns ApiResponseListAgencyResponse OK
     * @throws ApiError
     */
    public static listAgencies({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListAgencyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseAgencyResponse OK
     * @throws ApiError
     */
    public static createAgency({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: CreateAgencyRequest,
    }): CancelablePromise<ApiResponseAgencyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/agencies',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAgencyResponse OK
     * @throws ApiError
     */
    public static suspendAgency({
        organizationId,
        agencyId,
        requestBody,
    }: {
        organizationId: string,
        agencyId: string,
        requestBody: GovernanceActionRequest,
    }): CancelablePromise<ApiResponseAgencyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/suspend',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAgencyResponse OK
     * @throws ApiError
     */
    public static closeAgency({
        organizationId,
        agencyId,
        requestBody,
    }: {
        organizationId: string,
        agencyId: string,
        requestBody: GovernanceActionRequest,
    }): CancelablePromise<ApiResponseAgencyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/close',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAgencyResponse OK
     * @throws ApiError
     */
    public static activateAgency({
        organizationId,
        agencyId,
        requestBody,
    }: {
        organizationId: string,
        agencyId: string,
        requestBody: GovernanceActionRequest,
    }): CancelablePromise<ApiResponseAgencyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/activate',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAgencyResponse OK
     * @throws ApiError
     */
    public static updateAgency({
        agencyId,
        requestBody,
    }: {
        agencyId: string,
        requestBody: UpdateAgencyRequest,
    }): CancelablePromise<ApiResponseAgencyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

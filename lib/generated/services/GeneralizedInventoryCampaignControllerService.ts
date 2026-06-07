/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseCampaignResponse } from '../models/ApiResponseCampaignResponse';
import type { ApiResponseListCampaignResponse } from '../models/ApiResponseListCampaignResponse';
import type { PlanCampaignRequest } from '../models/PlanCampaignRequest';
import type { SubmitCampaignRequest } from '../models/SubmitCampaignRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class GeneralizedInventoryCampaignControllerService {
    /**
     * @returns ApiResponseListCampaignResponse OK
     * @throws ApiError
     */
    public static list12({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId?: string,
    }): CancelablePromise<ApiResponseListCampaignResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/generalized-inventory-campaigns',
            path: {
                'organizationId': organizationId,
            },
            query: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseCampaignResponse OK
     * @throws ApiError
     */
    public static plan({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: PlanCampaignRequest,
    }): CancelablePromise<ApiResponseCampaignResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/generalized-inventory-campaigns',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseCampaignResponse OK
     * @throws ApiError
     */
    public static submit1({
        campaignId,
        requestBody,
    }: {
        campaignId: string,
        requestBody: SubmitCampaignRequest,
    }): CancelablePromise<ApiResponseCampaignResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/generalized-inventory-campaigns/{campaignId}/submit',
            path: {
                'campaignId': campaignId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseCampaignResponse OK
     * @throws ApiError
     */
    public static start({
        campaignId,
    }: {
        campaignId: string,
    }): CancelablePromise<ApiResponseCampaignResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/generalized-inventory-campaigns/{campaignId}/start',
            path: {
                'campaignId': campaignId,
            },
        });
    }
    /**
     * @returns ApiResponseCampaignResponse OK
     * @throws ApiError
     */
    public static approve({
        campaignId,
    }: {
        campaignId: string,
    }): CancelablePromise<ApiResponseCampaignResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/generalized-inventory-campaigns/{campaignId}/approve',
            path: {
                'campaignId': campaignId,
            },
        });
    }
}

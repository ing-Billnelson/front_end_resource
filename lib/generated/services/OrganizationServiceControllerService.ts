/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseCommercialSubscriptionCatalogResponse } from '../models/ApiResponseCommercialSubscriptionCatalogResponse';
import type { ApiResponseListOrganizationServiceCatalogResponse } from '../models/ApiResponseListOrganizationServiceCatalogResponse';
import type { ApiResponseListOrganizationServicePackResponse } from '../models/ApiResponseListOrganizationServicePackResponse';
import type { ApiResponseOrganizationCommercialSubscriptionResponse } from '../models/ApiResponseOrganizationCommercialSubscriptionResponse';
import type { ApiResponseOrganizationServicesResponse } from '../models/ApiResponseOrganizationServicesResponse';
import type { ApplyCommercialSubscriptionRequest } from '../models/ApplyCommercialSubscriptionRequest';
import type { SubscribeOrganizationServiceRequest } from '../models/SubscribeOrganizationServiceRequest';
import type { UpdateOrganizationServiceQuotaRequest } from '../models/UpdateOrganizationServiceQuotaRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OrganizationServiceControllerService {
    /**
     * @returns ApiResponseOrganizationServicesResponse OK
     * @throws ApiError
     */
    public static getOrganizationServices({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseOrganizationServicesResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/services',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseOrganizationServicesResponse OK
     * @throws ApiError
     */
    public static subscribe({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: SubscribeOrganizationServiceRequest,
    }): CancelablePromise<ApiResponseOrganizationServicesResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/services',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseOrganizationCommercialSubscriptionResponse OK
     * @throws ApiError
     */
    public static applyCommercialSubscription({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: ApplyCommercialSubscriptionRequest,
    }): CancelablePromise<ApiResponseOrganizationCommercialSubscriptionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/commercial-subscriptions',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseOrganizationServicesResponse OK
     * @throws ApiError
     */
    public static updateQuota({
        organizationId,
        serviceCode,
        requestBody,
    }: {
        organizationId: string,
        serviceCode: string,
        requestBody: UpdateOrganizationServiceQuotaRequest,
    }): CancelablePromise<ApiResponseOrganizationServicesResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/organizations/{organizationId}/services/{serviceCode}/quota',
            path: {
                'organizationId': organizationId,
                'serviceCode': serviceCode,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListOrganizationServicePackResponse OK
     * @throws ApiError
     */
    public static listPacks(): CancelablePromise<ApiResponseListOrganizationServicePackResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/services/packs',
        });
    }
    /**
     * @returns ApiResponseListOrganizationServiceCatalogResponse OK
     * @throws ApiError
     */
    public static listCatalog(): CancelablePromise<ApiResponseListOrganizationServiceCatalogResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/services/catalog',
        });
    }
    /**
     * @returns ApiResponseCommercialSubscriptionCatalogResponse OK
     * @throws ApiError
     */
    public static listCommercialSubscriptionCatalog(): CancelablePromise<ApiResponseCommercialSubscriptionCatalogResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/commercial-subscriptions/catalog',
        });
    }
    /**
     * @returns ApiResponseOrganizationServicesResponse OK
     * @throws ApiError
     */
    public static unsubscribe({
        organizationId,
        serviceCode,
    }: {
        organizationId: string,
        serviceCode: string,
    }): CancelablePromise<ApiResponseOrganizationServicesResponse> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/organizations/{organizationId}/services/{serviceCode}',
            path: {
                'organizationId': organizationId,
                'serviceCode': serviceCode,
            },
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAppBusinessSettingsResponse } from '../models/ApiResponseAppBusinessSettingsResponse';
import type { UpdateAppBusinessSettingsRequest } from '../models/UpdateAppBusinessSettingsRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class GeneralOptionsControllerService {
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getGlobalOptions(): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/general-options/api/settings/global',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateGlobalOptions({
        requestBody,
    }: {
        requestBody: UpdateAppBusinessSettingsRequest,
    }): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/general-options/api/settings/global',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getGlobalOptions1(): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/generalOptions/api/settings/global',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateGlobalOptions1({
        requestBody,
    }: {
        requestBody: UpdateAppBusinessSettingsRequest,
    }): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/generalOptions/api/settings/global',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getAgencyOptions({
        agencyId,
    }: {
        agencyId: string,
    }): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/general-options/api/settings/agency/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateAgencyOptions({
        agencyId,
        requestBody,
    }: {
        agencyId: string,
        requestBody: UpdateAppBusinessSettingsRequest,
    }): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/general-options/api/settings/agency/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getAgencyOptions1({
        agencyId,
    }: {
        agencyId: string,
    }): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/generalOptions/api/settings/agency/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateAgencyOptions1({
        agencyId,
        requestBody,
    }: {
        agencyId: string,
        requestBody: UpdateAppBusinessSettingsRequest,
    }): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/generalOptions/api/settings/agency/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getOptions(): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/general-options',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateOptions({
        requestBody,
    }: {
        requestBody: UpdateAppBusinessSettingsRequest,
    }): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/general-options',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static getOptions1(): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/generalOptions',
        });
    }
    /**
     * @returns ApiResponseAppBusinessSettingsResponse OK
     * @throws ApiError
     */
    public static updateOptions1({
        requestBody,
    }: {
        requestBody: UpdateAppBusinessSettingsRequest,
    }): CancelablePromise<ApiResponseAppBusinessSettingsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/generalOptions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

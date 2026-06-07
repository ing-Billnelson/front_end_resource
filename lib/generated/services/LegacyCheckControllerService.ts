/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseCheckPaymentResponse } from '../models/ApiResponseCheckPaymentResponse';
import type { ApiResponseListCheckPaymentResponse } from '../models/ApiResponseListCheckPaymentResponse';
import type { RegisterCheckPaymentRequest } from '../models/RegisterCheckPaymentRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LegacyCheckControllerService {
    /**
     * @returns ApiResponseListCheckPaymentResponse OK
     * @throws ApiError
     */
    public static list17({
        organizationId,
        status,
        bankAccountId,
    }: {
        organizationId: string,
        status?: string,
        bankAccountId?: string,
    }): CancelablePromise<ApiResponseListCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/checks',
            query: {
                'organizationId': organizationId,
                'status': status,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @returns ApiResponseCheckPaymentResponse OK
     * @throws ApiError
     */
    public static register5({
        requestBody,
    }: {
        requestBody: RegisterCheckPaymentRequest,
    }): CancelablePromise<ApiResponseCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/checks',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseCheckPaymentResponse OK
     * @throws ApiError
     */
    public static deposit({
        checkPaymentId,
        accountId,
    }: {
        checkPaymentId: string,
        accountId: string,
    }): CancelablePromise<ApiResponseCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/checks/{checkPaymentId}/deposit',
            path: {
                'checkPaymentId': checkPaymentId,
            },
            query: {
                'accountId': accountId,
            },
        });
    }
}

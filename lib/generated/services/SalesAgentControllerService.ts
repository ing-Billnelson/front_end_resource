/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListThirdPartyBankAccountResponse } from '../models/ApiResponseListThirdPartyBankAccountResponse';
import type { ApiResponseListThirdPartyResponse } from '../models/ApiResponseListThirdPartyResponse';
import type { ApiResponseListThirdPartySearchResponse } from '../models/ApiResponseListThirdPartySearchResponse';
import type { ApiResponseThirdPartyBankAccountResponse } from '../models/ApiResponseThirdPartyBankAccountResponse';
import type { ApiResponseThirdPartyResponse } from '../models/ApiResponseThirdPartyResponse';
import type { ApiResponseThirdPartyStatisticsResponse } from '../models/ApiResponseThirdPartyStatisticsResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateCommercialThirdPartyRequest } from '../models/CreateCommercialThirdPartyRequest';
import type { ThirdPartyBankAccountRequest } from '../models/ThirdPartyBankAccountRequest';
import type { ThirdPartyFollowUpRequest } from '../models/ThirdPartyFollowUpRequest';
import type { ThirdPartyQualificationRequest } from '../models/ThirdPartyQualificationRequest';
import type { UpdateThirdPartyRequest } from '../models/UpdateThirdPartyRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SalesAgentControllerService {
    /**
     * @returns ApiResponseListThirdPartyResponse OK
     * @throws ApiError
     */
    public static listByOrganization3({
        organizationId,
        prospect,
    }: {
        organizationId: string,
        prospect?: boolean,
    }): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sales-agents',
            query: {
                'organizationId': organizationId,
                'prospect': prospect,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static create13({
        requestBody,
    }: {
        requestBody: CreateCommercialThirdPartyRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sales-agents',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static recomputeScore1({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sales-agents/{thirdPartyId}/score/recompute',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static resendCredentials1({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sales-agents/{thirdPartyId}/resend-credentials',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseListThirdPartyBankAccountResponse OK
     * @throws ApiError
     */
    public static listBankAccounts2({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseListThirdPartyBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sales-agents/{thirdPartyId}/bank-accounts',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyBankAccountResponse OK
     * @throws ApiError
     */
    public static addBankAccount1({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: ThirdPartyBankAccountRequest,
    }): CancelablePromise<ApiResponseThirdPartyBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sales-agents/{thirdPartyId}/bank-accounts',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static getById2({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sales-agents/{thirdPartyId}',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static delete10({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/sales-agents/{thirdPartyId}',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static update12({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: UpdateThirdPartyRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/sales-agents/{thirdPartyId}',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static qualify1({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: ThirdPartyQualificationRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/sales-agents/{thirdPartyId}/qualification',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static scheduleFollowUp2({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: ThirdPartyFollowUpRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/sales-agents/{thirdPartyId}/follow-up/schedule',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static completeFollowUp2({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: ThirdPartyFollowUpRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/sales-agents/{thirdPartyId}/follow-up/complete',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static deactivate1({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/sales-agents/{thirdPartyId}/deactivate',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static defineBankAccount1({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/sales-agents/{thirdPartyId}/bank-account',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static setPrimaryBankAccount1({
        thirdPartyId,
        bankAccountId,
    }: {
        thirdPartyId: string,
        bankAccountId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/sales-agents/{thirdPartyId}/bank-accounts/{bankAccountId}/set-primary',
            path: {
                'thirdPartyId': thirdPartyId,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static activate1({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/sales-agents/{thirdPartyId}/activate',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static defineAccountingAccount1({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/sales-agents/{thirdPartyId}/accounting-account',
            path: {
                'thirdPartyId': thirdPartyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListThirdPartyResponse OK
     * @throws ApiError
     */
    public static listWithoutBankAccount1({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sales-agents/without-bank-account',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseListThirdPartyResponse OK
     * @throws ApiError
     */
    public static listWithoutAccountingAccount1({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sales-agents/without-accounting-account',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyStatisticsResponse OK
     * @throws ApiError
     */
    public static statistics1({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseThirdPartyStatisticsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sales-agents/statistics',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseListThirdPartySearchResponse OK
     * @throws ApiError
     */
    public static searchByOrganization1({
        organizationId,
        q,
        segment,
        minimumQualificationScore,
        active,
        followUpStatus,
        page,
        size = 20,
    }: {
        organizationId: string,
        q: string,
        segment?: string,
        minimumQualificationScore?: number,
        active?: boolean,
        followUpStatus?: string,
        page?: number,
        size?: number,
    }): CancelablePromise<ApiResponseListThirdPartySearchResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sales-agents/search',
            query: {
                'organizationId': organizationId,
                'q': q,
                'segment': segment,
                'minimumQualificationScore': minimumQualificationScore,
                'active': active,
                'followUpStatus': followUpStatus,
                'page': page,
                'size': size,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static findByBankAccount1({
        organizationId,
        bankAccountNumber,
    }: {
        organizationId: string,
        bankAccountNumber: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sales-agents/by-bank-account/{bankAccountNumber}',
            path: {
                'bankAccountNumber': bankAccountNumber,
            },
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static findByAccountingAccount1({
        organizationId,
        accountingAccount,
    }: {
        organizationId: string,
        accountingAccount: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sales-agents/by-accounting-account/{accountingAccount}',
            path: {
                'accountingAccount': accountingAccount,
            },
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteBankAccount1({
        thirdPartyId,
        bankAccountId,
    }: {
        thirdPartyId: string,
        bankAccountId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/sales-agents/{thirdPartyId}/bank-accounts/{bankAccountId}',
            path: {
                'thirdPartyId': thirdPartyId,
                'bankAccountId': bankAccountId,
            },
        });
    }
}

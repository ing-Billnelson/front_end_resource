/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListThirdPartyBankAccountResponse } from '../models/ApiResponseListThirdPartyBankAccountResponse';
import type { ApiResponseListThirdPartyResponse } from '../models/ApiResponseListThirdPartyResponse';
import type { ApiResponseListThirdPartySearchResponse } from '../models/ApiResponseListThirdPartySearchResponse';
import type { ApiResponseLong } from '../models/ApiResponseLong';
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
export class ProspectControllerService {
    /**
     * @returns ApiResponseListThirdPartyResponse OK
     * @throws ApiError
     */
    public static listByOrganization4({
        organizationId,
        prospect,
    }: {
        organizationId: string,
        prospect?: boolean,
    }): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/prospects',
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
    public static create14({
        requestBody,
    }: {
        requestBody: CreateCommercialThirdPartyRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/prospects',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static recomputeScore2({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/prospects/{thirdPartyId}/score/recompute',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static resendCredentials2({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/prospects/{thirdPartyId}/resend-credentials',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static convertToCustomer({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/prospects/{thirdPartyId}/convert',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseListThirdPartyBankAccountResponse OK
     * @throws ApiError
     */
    public static listBankAccounts3({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseListThirdPartyBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/prospects/{thirdPartyId}/bank-accounts',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyBankAccountResponse OK
     * @throws ApiError
     */
    public static addBankAccount2({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: ThirdPartyBankAccountRequest,
    }): CancelablePromise<ApiResponseThirdPartyBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/prospects/{thirdPartyId}/bank-accounts',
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
    public static getById3({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/prospects/{thirdPartyId}',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static delete11({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/prospects/{thirdPartyId}',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static update13({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: UpdateThirdPartyRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/prospects/{thirdPartyId}',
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
    public static qualify2({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: ThirdPartyQualificationRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/prospects/{thirdPartyId}/qualification',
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
    public static scheduleFollowUp3({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: ThirdPartyFollowUpRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/prospects/{thirdPartyId}/follow-up/schedule',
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
    public static completeFollowUp3({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: ThirdPartyFollowUpRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/prospects/{thirdPartyId}/follow-up/complete',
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
    public static deactivate2({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/prospects/{thirdPartyId}/deactivate',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static defineBankAccount2({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/prospects/{thirdPartyId}/bank-account',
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
    public static setPrimaryBankAccount2({
        thirdPartyId,
        bankAccountId,
    }: {
        thirdPartyId: string,
        bankAccountId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/prospects/{thirdPartyId}/bank-accounts/{bankAccountId}/set-primary',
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
    public static activate2({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/prospects/{thirdPartyId}/activate',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static defineAccountingAccount2({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/prospects/{thirdPartyId}/accounting-account',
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
    public static listWithoutBankAccount2({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/prospects/without-bank-account',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseListThirdPartyResponse OK
     * @throws ApiError
     */
    public static listWithoutAccountingAccount2({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/prospects/without-accounting-account',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyStatisticsResponse OK
     * @throws ApiError
     */
    public static statistics2({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseThirdPartyStatisticsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/prospects/statistics',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseLong OK
     * @throws ApiError
     */
    public static conversionCount({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseLong> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/prospects/statistics/conversions',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseListThirdPartySearchResponse OK
     * @throws ApiError
     */
    public static searchByOrganization2({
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
            url: '/api/prospects/search',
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
    public static findByBankAccount2({
        organizationId,
        bankAccountNumber,
    }: {
        organizationId: string,
        bankAccountNumber: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/prospects/by-bank-account/{bankAccountNumber}',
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
    public static findByAccountingAccount2({
        organizationId,
        accountingAccount,
    }: {
        organizationId: string,
        accountingAccount: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/prospects/by-accounting-account/{accountingAccount}',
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
    public static deleteBankAccount2({
        thirdPartyId,
        bankAccountId,
    }: {
        thirdPartyId: string,
        bankAccountId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/prospects/{thirdPartyId}/bank-accounts/{bankAccountId}',
            path: {
                'thirdPartyId': thirdPartyId,
                'bankAccountId': bankAccountId,
            },
        });
    }
}

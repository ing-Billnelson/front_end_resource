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
export class ClientControllerService {
    /**
     * @returns ApiResponseListThirdPartyResponse OK
     * @throws ApiError
     */
    public static listByOrganization6({
        organizationId,
        prospect,
    }: {
        organizationId: string,
        prospect?: boolean,
    }): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients',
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
    public static create22({
        requestBody,
    }: {
        requestBody: CreateCommercialThirdPartyRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/clients',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static recomputeScore4({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/clients/{thirdPartyId}/score/recompute',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static resendCredentials4({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/clients/{thirdPartyId}/resend-credentials',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseListThirdPartyBankAccountResponse OK
     * @throws ApiError
     */
    public static listBankAccounts5({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseListThirdPartyBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/{thirdPartyId}/bank-accounts',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyBankAccountResponse OK
     * @throws ApiError
     */
    public static addBankAccount4({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: ThirdPartyBankAccountRequest,
    }): CancelablePromise<ApiResponseThirdPartyBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/clients/{thirdPartyId}/bank-accounts',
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
    public static getById5({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/{thirdPartyId}',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static delete13({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/clients/{thirdPartyId}',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static update15({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: UpdateThirdPartyRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}',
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
    public static qualify4({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: ThirdPartyQualificationRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/qualification',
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
    public static scheduleFollowUp5({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: ThirdPartyFollowUpRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/follow-up/schedule',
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
    public static completeFollowUp5({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: ThirdPartyFollowUpRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/follow-up/complete',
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
    public static deactivate4({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/deactivate',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static defineBankAccount4({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/bank-account',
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
    public static setPrimaryBankAccount4({
        thirdPartyId,
        bankAccountId,
    }: {
        thirdPartyId: string,
        bankAccountId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/bank-accounts/{bankAccountId}/set-primary',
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
    public static activate4({
        thirdPartyId,
    }: {
        thirdPartyId: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/activate',
            path: {
                'thirdPartyId': thirdPartyId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static defineAccountingAccount4({
        thirdPartyId,
        requestBody,
    }: {
        thirdPartyId: string,
        requestBody: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/clients/{thirdPartyId}/accounting-account',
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
    public static listWithoutBankAccount4({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/without-bank-account',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseListThirdPartyResponse OK
     * @throws ApiError
     */
    public static listWithoutAccountingAccount4({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/without-accounting-account',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseThirdPartyStatisticsResponse OK
     * @throws ApiError
     */
    public static statistics4({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseThirdPartyStatisticsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/statistics',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseListThirdPartySearchResponse OK
     * @throws ApiError
     */
    public static searchByOrganization4({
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
            url: '/api/clients/search',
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
    public static findByBankAccount4({
        organizationId,
        bankAccountNumber,
    }: {
        organizationId: string,
        bankAccountNumber: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/by-bank-account/{bankAccountNumber}',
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
    public static findByAccountingAccount4({
        organizationId,
        accountingAccount,
    }: {
        organizationId: string,
        accountingAccount: string,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/clients/by-accounting-account/{accountingAccount}',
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
    public static deleteBankAccount4({
        thirdPartyId,
        bankAccountId,
    }: {
        thirdPartyId: string,
        bankAccountId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/clients/{thirdPartyId}/bank-accounts/{bankAccountId}',
            path: {
                'thirdPartyId': thirdPartyId,
                'bankAccountId': bankAccountId,
            },
        });
    }
}

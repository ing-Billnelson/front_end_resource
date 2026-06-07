/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBankAccountResponse } from '../models/ApiResponseBankAccountResponse';
import type { ApiResponseCheckPaymentResponse } from '../models/ApiResponseCheckPaymentResponse';
import type { ApiResponseInvoiceSettlementResponse } from '../models/ApiResponseInvoiceSettlementResponse';
import type { ApiResponseListBankAccountResponse } from '../models/ApiResponseListBankAccountResponse';
import type { ApiResponseListCheckPaymentResponse } from '../models/ApiResponseListCheckPaymentResponse';
import type { ApiResponseListInvoiceSettlementResponse } from '../models/ApiResponseListInvoiceSettlementResponse';
import type { ApiResponseListReconciliationResponse } from '../models/ApiResponseListReconciliationResponse';
import type { ApiResponseReconciliationResponse } from '../models/ApiResponseReconciliationResponse';
import type { OpenReconciliationRequest } from '../models/OpenReconciliationRequest';
import type { RegisterBankAccountRequest } from '../models/RegisterBankAccountRequest';
import type { RegisterCheckPaymentRequest } from '../models/RegisterCheckPaymentRequest';
import type { RegisterInvoiceSettlementRequest } from '../models/RegisterInvoiceSettlementRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TreasuryControllerService {
    /**
     * @returns ApiResponseListBankAccountResponse OK
     * @throws ApiError
     */
    public static listBankAccounts({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseBankAccountResponse OK
     * @throws ApiError
     */
    public static registerBankAccount({
        requestBody,
    }: {
        requestBody: RegisterBankAccountRequest,
    }): CancelablePromise<ApiResponseBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/bank-accounts',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListReconciliationResponse OK
     * @throws ApiError
     */
    public static listReconciliations({
        organizationId,
        bankAccountId,
    }: {
        organizationId: string,
        bankAccountId?: string,
    }): CancelablePromise<ApiResponseListReconciliationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/reconciliations',
            query: {
                'organizationId': organizationId,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @returns ApiResponseReconciliationResponse OK
     * @throws ApiError
     */
    public static openReconciliation({
        requestBody,
    }: {
        requestBody: OpenReconciliationRequest,
    }): CancelablePromise<ApiResponseReconciliationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/bank-accounts/reconciliations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseReconciliationResponse OK
     * @throws ApiError
     */
    public static closeReconciliation({
        reconciliationId,
    }: {
        reconciliationId: string,
    }): CancelablePromise<ApiResponseReconciliationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/bank-accounts/reconciliations/{reconciliationId}/close',
            path: {
                'reconciliationId': reconciliationId,
            },
        });
    }
    /**
     * @returns ApiResponseListInvoiceSettlementResponse OK
     * @throws ApiError
     */
    public static listInvoiceSettlements({
        organizationId,
        invoiceId,
    }: {
        organizationId: string,
        invoiceId?: string,
    }): CancelablePromise<ApiResponseListInvoiceSettlementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/invoice-settlements',
            query: {
                'organizationId': organizationId,
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @returns ApiResponseInvoiceSettlementResponse OK
     * @throws ApiError
     */
    public static registerInvoiceSettlement({
        requestBody,
    }: {
        requestBody: RegisterInvoiceSettlementRequest,
    }): CancelablePromise<ApiResponseInvoiceSettlementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/bank-accounts/invoice-settlements',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListCheckPaymentResponse OK
     * @throws ApiError
     */
    public static listChecks({
        organizationId,
        bankAccountId,
    }: {
        organizationId: string,
        bankAccountId?: string,
    }): CancelablePromise<ApiResponseListCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/checks',
            query: {
                'organizationId': organizationId,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @returns ApiResponseCheckPaymentResponse OK
     * @throws ApiError
     */
    public static registerCheck({
        requestBody,
    }: {
        requestBody: RegisterCheckPaymentRequest,
    }): CancelablePromise<ApiResponseCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/bank-accounts/checks',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseCheckPaymentResponse OK
     * @throws ApiError
     */
    public static clearCheck({
        checkPaymentId,
    }: {
        checkPaymentId: string,
    }): CancelablePromise<ApiResponseCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/bank-accounts/checks/{checkPaymentId}/clear',
            path: {
                'checkPaymentId': checkPaymentId,
            },
        });
    }
    /**
     * @returns ApiResponseBankAccountResponse OK
     * @throws ApiError
     */
    public static getBankAccount({
        bankAccountId,
    }: {
        bankAccountId: string,
    }): CancelablePromise<ApiResponseBankAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/{bankAccountId}',
            path: {
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @returns ApiResponseReconciliationResponse OK
     * @throws ApiError
     */
    public static getReconciliation({
        reconciliationId,
    }: {
        reconciliationId: string,
    }): CancelablePromise<ApiResponseReconciliationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/reconciliations/{reconciliationId}',
            path: {
                'reconciliationId': reconciliationId,
            },
        });
    }
    /**
     * @returns ApiResponseInvoiceSettlementResponse OK
     * @throws ApiError
     */
    public static getInvoiceSettlement({
        settlementId,
    }: {
        settlementId: string,
    }): CancelablePromise<ApiResponseInvoiceSettlementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/invoice-settlements/{settlementId}',
            path: {
                'settlementId': settlementId,
            },
        });
    }
    /**
     * @returns ApiResponseCheckPaymentResponse OK
     * @throws ApiError
     */
    public static getCheckPayment({
        checkPaymentId,
    }: {
        checkPaymentId: string,
    }): CancelablePromise<ApiResponseCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/checks/{checkPaymentId}',
            path: {
                'checkPaymentId': checkPaymentId,
            },
        });
    }
}

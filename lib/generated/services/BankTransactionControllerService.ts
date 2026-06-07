/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBankTransactionResponse } from '../models/ApiResponseBankTransactionResponse';
import type { ApiResponseListBankTransactionResponse } from '../models/ApiResponseListBankTransactionResponse';
import type { ApiResponseReconciliationRunResult } from '../models/ApiResponseReconciliationRunResult';
import type { ManualReconcileBankTransactionRequest } from '../models/ManualReconcileBankTransactionRequest';
import type { RegisterBankTransactionRequest } from '../models/RegisterBankTransactionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BankTransactionControllerService {
    /**
     * @returns ApiResponseBankTransactionResponse OK
     * @throws ApiError
     */
    public static register4({
        requestBody,
    }: {
        requestBody: RegisterBankTransactionRequest,
    }): CancelablePromise<ApiResponseBankTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/transactions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseBankTransactionResponse OK
     * @throws ApiError
     */
    public static manualReconcile({
        requestBody,
    }: {
        requestBody: ManualReconcileBankTransactionRequest,
    }): CancelablePromise<ApiResponseBankTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/reconciliations/manual',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseReconciliationRunResult OK
     * @throws ApiError
     */
    public static autoReconcile({
        bankAccountId,
    }: {
        bankAccountId: string,
    }): CancelablePromise<ApiResponseReconciliationRunResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/reconciliations/auto/{bankAccountId}',
            path: {
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @returns ApiResponseListBankTransactionResponse OK
     * @throws ApiError
     */
    public static listByBankAccount({
        bankAccountId,
        limit = 50,
    }: {
        bankAccountId: string,
        limit?: number,
    }): CancelablePromise<ApiResponseListBankTransactionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/bank-accounts/{bankAccountId}/transactions',
            path: {
                'bankAccountId': bankAccountId,
            },
            query: {
                'limit': limit,
            },
        });
    }
}

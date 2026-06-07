/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBankTransactionResponse } from '../models/ApiResponseBankTransactionResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { ManualReconcileBankTransactionRequest } from '../models/ManualReconcileBankTransactionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LegacyReconciliationControllerService {
    /**
     * @returns ApiResponseBankTransactionResponse OK
     * @throws ApiError
     */
    public static manualReconcile1({
        requestBody,
    }: {
        requestBody: ManualReconcileBankTransactionRequest,
    }): CancelablePromise<ApiResponseBankTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/reconciliation/manual',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static autoReconcile1({
        accountId,
    }: {
        accountId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/reconciliation/auto/{accountId}',
            path: {
                'accountId': accountId,
            },
        });
    }
}

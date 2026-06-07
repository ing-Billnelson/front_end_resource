/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBankStatementResponse } from '../models/ApiResponseBankStatementResponse';
import type { ApiResponseListBankStatementResponse } from '../models/ApiResponseListBankStatementResponse';
import type { RegisterBankStatementRequest } from '../models/RegisterBankStatementRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BankStatementControllerService {
    /**
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static register({
        requestBody,
    }: {
        requestBody: RegisterBankStatementRequest,
    }): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/statements/import',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static register1({
        requestBody,
    }: {
        requestBody: RegisterBankStatementRequest,
    }): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/statements/import',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListBankStatementResponse OK
     * @throws ApiError
     */
    public static listStatements({
        organizationId,
        bankAccountId,
    }: {
        organizationId: string,
        bankAccountId?: string,
    }): CancelablePromise<ApiResponseListBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/statements',
            query: {
                'organizationId': organizationId,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static register2({
        requestBody,
    }: {
        requestBody: RegisterBankStatementRequest,
    }): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/treasury/statements',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListBankStatementResponse OK
     * @throws ApiError
     */
    public static listStatements1({
        organizationId,
        bankAccountId,
    }: {
        organizationId: string,
        bankAccountId?: string,
    }): CancelablePromise<ApiResponseListBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/statements',
            query: {
                'organizationId': organizationId,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static register3({
        requestBody,
    }: {
        requestBody: RegisterBankStatementRequest,
    }): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banking/statements',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static getStatement({
        statementId,
    }: {
        statementId: string,
    }): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/treasury/statements/{statementId}',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @returns ApiResponseBankStatementResponse OK
     * @throws ApiError
     */
    public static getStatement1({
        statementId,
    }: {
        statementId: string,
    }): CancelablePromise<ApiResponseBankStatementResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banking/statements/{statementId}',
            path: {
                'statementId': statementId,
            },
        });
    }
}

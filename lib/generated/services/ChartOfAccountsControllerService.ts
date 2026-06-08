/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAccountResponse } from '../models/ApiResponseAccountResponse';
import type { ApiResponseListAccountResponse } from '../models/ApiResponseListAccountResponse';
import type { CreateAccountGenerationRequest } from '../models/CreateAccountGenerationRequest';
import type { CreateAccountRequest } from '../models/CreateAccountRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ChartOfAccountsControllerService {
    /**
     * @returns ApiResponseListAccountResponse OK
     * @throws ApiError
     */
    public static listAccounts1({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/accounts',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseAccountResponse OK
     * @throws ApiError
     */
    public static createAccount1({
        requestBody,
    }: {
        requestBody: CreateAccountRequest,
    }): CancelablePromise<ApiResponseAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/accounts',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAccountResponse OK
     * @throws ApiError
     */
    public static generateAccount({
        requestBody,
    }: {
        requestBody: CreateAccountGenerationRequest,
    }): CancelablePromise<ApiResponseAccountResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/accounts/generate',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAccountResponse OK
     * @throws ApiError
     */
    public static getAccount1({
        accountId,
    }: {
        accountId: string,
    }): CancelablePromise<ApiResponseAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/accounts/{accountId}',
            path: {
                'accountId': accountId,
            },
        });
    }
    /**
     * @returns ApiResponseAccountResponse OK
     * @throws ApiError
     */
    public static updateAccount1({
        accountId,
        requestBody,
    }: {
        accountId: string,
        requestBody: CreateAccountRequest,
    }): CancelablePromise<ApiResponseAccountResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/accounting/accounts/{accountId}',
            path: {
                'accountId': accountId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAccountResponse OK
     * @throws ApiError
     */
    public static searchAccounts({
        organizationId,
        prefix,
    }: {
        organizationId: string,
        prefix: string,
    }): CancelablePromise<ApiResponseListAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/accounts/search',
            query: {
                'organizationId': organizationId,
                'prefix': prefix,
            },
        });
    }
}

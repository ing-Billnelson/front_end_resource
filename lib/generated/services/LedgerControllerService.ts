/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseLedgerResponse } from '../models/ApiResponseLedgerResponse';
import type { ApiResponseListLedgerResponse } from '../models/ApiResponseListLedgerResponse';
import type { CreateLedgerRequest } from '../models/CreateLedgerRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LedgerControllerService {
    /**
     * @returns ApiResponseListLedgerResponse OK
     * @throws ApiError
     */
    public static listLedgers({
        organizationId,
        type,
    }: {
        organizationId: string,
        type?: 'ACH' | 'VEN' | 'BQ' | 'CAISSE' | 'OD',
    }): CancelablePromise<ApiResponseListLedgerResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/ledgers',
            query: {
                'organizationId': organizationId,
                'type': type,
            },
        });
    }
    /**
     * @returns ApiResponseLedgerResponse OK
     * @throws ApiError
     */
    public static createLedger({
        requestBody,
    }: {
        requestBody: CreateLedgerRequest,
    }): CancelablePromise<ApiResponseLedgerResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/ledgers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseLedgerResponse OK
     * @throws ApiError
     */
    public static getLedger({
        ledgerId,
    }: {
        ledgerId: string,
    }): CancelablePromise<ApiResponseLedgerResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/ledgers/{ledgerId}',
            path: {
                'ledgerId': ledgerId,
            },
        });
    }
}

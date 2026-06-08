/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseFiscalYearResponse } from '../models/ApiResponseFiscalYearResponse';
import type { ApiResponseListFiscalYearResponse } from '../models/ApiResponseListFiscalYearResponse';
import type { CreateFiscalYearRequest } from '../models/CreateFiscalYearRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class FiscalYearControllerService {
    /**
     * @returns ApiResponseListFiscalYearResponse OK
     * @throws ApiError
     */
    public static listFiscalYears({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListFiscalYearResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/fiscal-years',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseFiscalYearResponse OK
     * @throws ApiError
     */
    public static createFiscalYear({
        requestBody,
    }: {
        requestBody: CreateFiscalYearRequest,
    }): CancelablePromise<ApiResponseFiscalYearResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/fiscal-years',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseFiscalYearResponse OK
     * @throws ApiError
     */
    public static closeFiscalYear({
        fiscalYearId,
    }: {
        fiscalYearId: string,
    }): CancelablePromise<ApiResponseFiscalYearResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/fiscal-years/{fiscalYearId}/close',
            path: {
                'fiscalYearId': fiscalYearId,
            },
        });
    }
    /**
     * @returns ApiResponseFiscalYearResponse OK
     * @throws ApiError
     */
    public static getFiscalYear({
        fiscalYearId,
    }: {
        fiscalYearId: string,
    }): CancelablePromise<ApiResponseFiscalYearResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/fiscal-years/{fiscalYearId}',
            path: {
                'fiscalYearId': fiscalYearId,
            },
        });
    }
}

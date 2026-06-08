/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAccountingPeriodResponse } from '../models/ApiResponseAccountingPeriodResponse';
import type { ApiResponseListAccountingPeriodResponse } from '../models/ApiResponseListAccountingPeriodResponse';
import type { CreateAccountingPeriodRequest } from '../models/CreateAccountingPeriodRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingPeriodControllerService {
    /**
     * @returns ApiResponseListAccountingPeriodResponse OK
     * @throws ApiError
     */
    public static listPeriods({
        organizationId,
        fiscalYearId,
    }: {
        organizationId: string,
        fiscalYearId: string,
    }): CancelablePromise<ApiResponseListAccountingPeriodResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/periods',
            query: {
                'organizationId': organizationId,
                'fiscalYearId': fiscalYearId,
            },
        });
    }
    /**
     * @returns ApiResponseAccountingPeriodResponse OK
     * @throws ApiError
     */
    public static createPeriod({
        requestBody,
    }: {
        requestBody: CreateAccountingPeriodRequest,
    }): CancelablePromise<ApiResponseAccountingPeriodResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/periods',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAccountingPeriodResponse OK
     * @throws ApiError
     */
    public static closePeriod({
        periodId,
    }: {
        periodId: string,
    }): CancelablePromise<ApiResponseAccountingPeriodResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/periods/{periodId}/close',
            path: {
                'periodId': periodId,
            },
        });
    }
}

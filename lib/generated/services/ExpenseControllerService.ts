/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddExpenseLineRequest } from '../models/AddExpenseLineRequest';
import type { ApiResponseExpenseLineResponse } from '../models/ApiResponseExpenseLineResponse';
import type { ApiResponseExpenseReportResponse } from '../models/ApiResponseExpenseReportResponse';
import type { ApiResponseListExpenseLineResponse } from '../models/ApiResponseListExpenseLineResponse';
import type { ApiResponseListExpenseReportResponse } from '../models/ApiResponseListExpenseReportResponse';
import type { CreateExpenseReportRequest } from '../models/CreateExpenseReportRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ExpenseControllerService {
    /**
     * @returns ApiResponseExpenseReportResponse OK
     * @throws ApiError
     */
    public static submitExpenseReport({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/expenses/{id}/submit',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseExpenseReportResponse OK
     * @throws ApiError
     */
    public static rejectExpenseReport({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/expenses/{id}/reject',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseExpenseReportResponse OK
     * @throws ApiError
     */
    public static reimburseExpenseReport({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/expenses/{id}/reimburse',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseExpenseReportResponse OK
     * @throws ApiError
     */
    public static approveExpenseReport({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/expenses/{id}/approve',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseListExpenseReportResponse OK
     * @throws ApiError
     */
    public static listExpenseReports({
        employeeId,
    }: {
        employeeId: string,
    }): CancelablePromise<ApiResponseListExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/expenses',
            query: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @returns ApiResponseExpenseReportResponse OK
     * @throws ApiError
     */
    public static createExpenseReport({
        requestBody,
    }: {
        requestBody: CreateExpenseReportRequest,
    }): CancelablePromise<ApiResponseExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/expenses',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListExpenseLineResponse OK
     * @throws ApiError
     */
    public static listExpenseLines({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseListExpenseLineResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/expenses/{id}/lines',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseExpenseLineResponse OK
     * @throws ApiError
     */
    public static addExpenseLine({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: AddExpenseLineRequest,
    }): CancelablePromise<ApiResponseExpenseLineResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/expenses/{id}/lines',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseExpenseReportResponse OK
     * @throws ApiError
     */
    public static getExpenseReport({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseExpenseReportResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/expenses/{id}',
            path: {
                'id': id,
            },
        });
    }
}

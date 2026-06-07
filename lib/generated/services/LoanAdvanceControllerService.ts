/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListLoanAdvanceResponse } from '../models/ApiResponseListLoanAdvanceResponse';
import type { ApiResponseLoanAdvanceResponse } from '../models/ApiResponseLoanAdvanceResponse';
import type { RejectLoanRequest } from '../models/RejectLoanRequest';
import type { RequestLoanAdvanceRequest } from '../models/RequestLoanAdvanceRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LoanAdvanceControllerService {
    /**
     * @returns ApiResponseLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static rejectLoanAdvance({
        loanAdvanceId,
        requestBody,
    }: {
        loanAdvanceId: string,
        requestBody: RejectLoanRequest,
    }): CancelablePromise<ApiResponseLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/loan-advances/{loanAdvanceId}/reject',
            path: {
                'loanAdvanceId': loanAdvanceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static approveLoanAdvance({
        loanAdvanceId,
    }: {
        loanAdvanceId: string,
    }): CancelablePromise<ApiResponseLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/loan-advances/{loanAdvanceId}/approve',
            path: {
                'loanAdvanceId': loanAdvanceId,
            },
        });
    }
    /**
     * @returns ApiResponseLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static requestLoanAdvance({
        requestBody,
    }: {
        requestBody: RequestLoanAdvanceRequest,
    }): CancelablePromise<ApiResponseLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/loan-advances',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static getLoanAdvance({
        loanAdvanceId,
    }: {
        loanAdvanceId: string,
    }): CancelablePromise<ApiResponseLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/loan-advances/{loanAdvanceId}',
            path: {
                'loanAdvanceId': loanAdvanceId,
            },
        });
    }
    /**
     * @returns ApiResponseListLoanAdvanceResponse OK
     * @throws ApiError
     */
    public static listByEmployee3({
        employeeId,
    }: {
        employeeId: string,
    }): CancelablePromise<ApiResponseListLoanAdvanceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/loan-advances/employee/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
        });
    }
}

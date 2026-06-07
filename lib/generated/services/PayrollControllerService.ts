/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListPayrollEntryResponse } from '../models/ApiResponseListPayrollEntryResponse';
import type { ApiResponseListPayrollRunResponse } from '../models/ApiResponseListPayrollRunResponse';
import type { ApiResponseListPayslipLineResponse } from '../models/ApiResponseListPayslipLineResponse';
import type { ApiResponsePayrollRunResponse } from '../models/ApiResponsePayrollRunResponse';
import type { RunPayrollRequest } from '../models/RunPayrollRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PayrollControllerService {
    /**
     * @returns ApiResponsePayrollRunResponse OK
     * @throws ApiError
     */
    public static validatePayroll({
        payrollRunId,
    }: {
        payrollRunId: string,
    }): CancelablePromise<ApiResponsePayrollRunResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/payroll/runs/{payrollRunId}/validate',
            path: {
                'payrollRunId': payrollRunId,
            },
        });
    }
    /**
     * @returns ApiResponsePayrollRunResponse OK
     * @throws ApiError
     */
    public static runPayroll({
        requestBody,
    }: {
        requestBody: RunPayrollRequest,
    }): CancelablePromise<ApiResponsePayrollRunResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/payroll/run',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListPayrollRunResponse OK
     * @throws ApiError
     */
    public static listPayrollRuns({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListPayrollRunResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/payroll/runs',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponsePayrollRunResponse OK
     * @throws ApiError
     */
    public static getPayrollRun({
        payrollRunId,
    }: {
        payrollRunId: string,
    }): CancelablePromise<ApiResponsePayrollRunResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/payroll/runs/{payrollRunId}',
            path: {
                'payrollRunId': payrollRunId,
            },
        });
    }
    /**
     * @returns ApiResponseListPayrollEntryResponse OK
     * @throws ApiError
     */
    public static getPayrollEntries({
        payrollRunId,
    }: {
        payrollRunId: string,
    }): CancelablePromise<ApiResponseListPayrollEntryResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/payroll/runs/{payrollRunId}/entries',
            path: {
                'payrollRunId': payrollRunId,
            },
        });
    }
    /**
     * @returns ApiResponseListPayslipLineResponse OK
     * @throws ApiError
     */
    public static getPayslipLines({
        payrollEntryId,
    }: {
        payrollEntryId: string,
    }): CancelablePromise<ApiResponseListPayslipLineResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/payroll/entries/{payrollEntryId}/payslip',
            path: {
                'payrollEntryId': payrollEntryId,
            },
        });
    }
}

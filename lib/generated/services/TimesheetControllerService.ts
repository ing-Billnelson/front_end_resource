/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListTimesheetResponse } from '../models/ApiResponseListTimesheetResponse';
import type { ApiResponseTimesheetResponse } from '../models/ApiResponseTimesheetResponse';
import type { CreateTimesheetRequest } from '../models/CreateTimesheetRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TimesheetControllerService {
    /**
     * @returns ApiResponseTimesheetResponse OK
     * @throws ApiError
     */
    public static validateTimesheet({
        timesheetId,
    }: {
        timesheetId: string,
    }): CancelablePromise<ApiResponseTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/timesheets/{timesheetId}/validate',
            path: {
                'timesheetId': timesheetId,
            },
        });
    }
    /**
     * @returns ApiResponseTimesheetResponse OK
     * @throws ApiError
     */
    public static submitTimesheet({
        timesheetId,
    }: {
        timesheetId: string,
    }): CancelablePromise<ApiResponseTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/timesheets/{timesheetId}/submit',
            path: {
                'timesheetId': timesheetId,
            },
        });
    }
    /**
     * @returns ApiResponseListTimesheetResponse OK
     * @throws ApiError
     */
    public static listByOrganization1({
        organizationId,
        periode,
    }: {
        organizationId: string,
        periode: string,
    }): CancelablePromise<ApiResponseListTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/timesheets',
            query: {
                'organizationId': organizationId,
                'periode': periode,
            },
        });
    }
    /**
     * @returns ApiResponseTimesheetResponse OK
     * @throws ApiError
     */
    public static createTimesheet({
        requestBody,
    }: {
        requestBody: CreateTimesheetRequest,
    }): CancelablePromise<ApiResponseTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/timesheets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseTimesheetResponse OK
     * @throws ApiError
     */
    public static getTimesheet({
        timesheetId,
    }: {
        timesheetId: string,
    }): CancelablePromise<ApiResponseTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/timesheets/{timesheetId}',
            path: {
                'timesheetId': timesheetId,
            },
        });
    }
    /**
     * @returns ApiResponseListTimesheetResponse OK
     * @throws ApiError
     */
    public static listByEmployee({
        employeeId,
        periode,
    }: {
        employeeId: string,
        periode: string,
    }): CancelablePromise<ApiResponseListTimesheetResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/timesheets/employee/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
            query: {
                'periode': periode,
            },
        });
    }
}

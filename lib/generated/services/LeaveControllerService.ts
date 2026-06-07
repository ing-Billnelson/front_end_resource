/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseLeaveResponse } from '../models/ApiResponseLeaveResponse';
import type { ApiResponseListLeaveResponse } from '../models/ApiResponseListLeaveResponse';
import type { RejectLeaveRequest } from '../models/RejectLeaveRequest';
import type { SubmitLeaveRequest } from '../models/SubmitLeaveRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LeaveControllerService {
    /**
     * @returns ApiResponseLeaveResponse OK
     * @throws ApiError
     */
    public static rejectLeave({
        leaveRequestId,
        requestBody,
    }: {
        leaveRequestId: string,
        requestBody: RejectLeaveRequest,
    }): CancelablePromise<ApiResponseLeaveResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/leaves/{leaveRequestId}/reject',
            path: {
                'leaveRequestId': leaveRequestId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseLeaveResponse OK
     * @throws ApiError
     */
    public static cancelLeave({
        leaveRequestId,
    }: {
        leaveRequestId: string,
    }): CancelablePromise<ApiResponseLeaveResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/leaves/{leaveRequestId}/cancel',
            path: {
                'leaveRequestId': leaveRequestId,
            },
        });
    }
    /**
     * @returns ApiResponseLeaveResponse OK
     * @throws ApiError
     */
    public static approveLeave({
        leaveRequestId,
    }: {
        leaveRequestId: string,
    }): CancelablePromise<ApiResponseLeaveResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/leaves/{leaveRequestId}/approve',
            path: {
                'leaveRequestId': leaveRequestId,
            },
        });
    }
    /**
     * @returns ApiResponseLeaveResponse OK
     * @throws ApiError
     */
    public static submitLeave({
        requestBody,
    }: {
        requestBody: SubmitLeaveRequest,
    }): CancelablePromise<ApiResponseLeaveResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/leaves',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseLeaveResponse OK
     * @throws ApiError
     */
    public static getLeaveRequest({
        leaveRequestId,
    }: {
        leaveRequestId: string,
    }): CancelablePromise<ApiResponseLeaveResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/leaves/{leaveRequestId}',
            path: {
                'leaveRequestId': leaveRequestId,
            },
        });
    }
    /**
     * @returns ApiResponseListLeaveResponse OK
     * @throws ApiError
     */
    public static listPendingLeaves({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId?: string,
    }): CancelablePromise<ApiResponseListLeaveResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/leaves/pending',
            query: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseListLeaveResponse OK
     * @throws ApiError
     */
    public static listLeavesByEmployee({
        employeeId,
    }: {
        employeeId: string,
    }): CancelablePromise<ApiResponseListLeaveResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/leaves/employee/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
        });
    }
}

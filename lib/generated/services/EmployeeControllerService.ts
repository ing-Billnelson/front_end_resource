/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddContractRequest } from '../models/AddContractRequest';
import type { AddDependentRequest } from '../models/AddDependentRequest';
import type { ApiResponseContractResponse } from '../models/ApiResponseContractResponse';
import type { ApiResponseDependentResponse } from '../models/ApiResponseDependentResponse';
import type { ApiResponseEmployeeMembershipResponse } from '../models/ApiResponseEmployeeMembershipResponse';
import type { ApiResponseEmployeeResponse } from '../models/ApiResponseEmployeeResponse';
import type { ApiResponseListContractResponse } from '../models/ApiResponseListContractResponse';
import type { ApiResponseListDependentResponse } from '../models/ApiResponseListDependentResponse';
import type { ApiResponseListEmployeeMembershipResponse } from '../models/ApiResponseListEmployeeMembershipResponse';
import type { ApiResponseListEmployeeResponse } from '../models/ApiResponseListEmployeeResponse';
import type { ApiResponseListLeaveBalanceResponse } from '../models/ApiResponseListLeaveBalanceResponse';
import type { ApiResponseListOrganizationRoleResponse } from '../models/ApiResponseListOrganizationRoleResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateEmployeeRequest } from '../models/CreateEmployeeRequest';
import type { InviteEmployeeRequest } from '../models/InviteEmployeeRequest';
import type { SuspendRequest } from '../models/SuspendRequest';
import type { TerminateEmployeeRequest } from '../models/TerminateEmployeeRequest';
import type { UpdateEmployeeRequest } from '../models/UpdateEmployeeRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class EmployeeControllerService {
    /**
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static getEmployee({
        employeeId,
    }: {
        employeeId: string,
    }): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static updateEmployee({
        employeeId,
        requestBody,
    }: {
        employeeId: string,
        requestBody: UpdateEmployeeRequest,
    }): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static terminateEmployee({
        employeeId,
        requestBody,
    }: {
        employeeId: string,
        requestBody: TerminateEmployeeRequest,
    }): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/{employeeId}/terminate',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static suspendEmployee({
        employeeId,
        requestBody,
    }: {
        employeeId: string,
        requestBody: SuspendRequest,
    }): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/{employeeId}/suspend',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static reactivateEmployee({
        employeeId,
    }: {
        employeeId: string,
    }): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/employees/{employeeId}/reactivate',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @returns ApiResponseListEmployeeResponse OK
     * @throws ApiError
     */
    public static listEmployees({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId?: string,
    }): CancelablePromise<ApiResponseListEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees',
            query: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseEmployeeResponse OK
     * @throws ApiError
     */
    public static createEmployee({
        requestBody,
    }: {
        requestBody: CreateEmployeeRequest,
    }): CancelablePromise<ApiResponseEmployeeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/employees',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListDependentResponse OK
     * @throws ApiError
     */
    public static getDependents({
        employeeId,
    }: {
        employeeId: string,
    }): CancelablePromise<ApiResponseListDependentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}/dependents',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @returns ApiResponseDependentResponse OK
     * @throws ApiError
     */
    public static addDependent({
        employeeId,
        requestBody,
    }: {
        employeeId: string,
        requestBody: AddDependentRequest,
    }): CancelablePromise<ApiResponseDependentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/employees/{employeeId}/dependents',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListContractResponse OK
     * @throws ApiError
     */
    public static getContracts({
        employeeId,
    }: {
        employeeId: string,
    }): CancelablePromise<ApiResponseListContractResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}/contracts',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @returns ApiResponseContractResponse OK
     * @throws ApiError
     */
    public static addContract({
        employeeId,
        requestBody,
    }: {
        employeeId: string,
        requestBody: AddContractRequest,
    }): CancelablePromise<ApiResponseContractResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/employees/{employeeId}/contracts',
            path: {
                'employeeId': employeeId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseEmployeeMembershipResponse OK
     * @throws ApiError
     */
    public static inviteEmployee({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: InviteEmployeeRequest,
    }): CancelablePromise<ApiResponseEmployeeMembershipResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/employees/invite',
            query: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListLeaveBalanceResponse OK
     * @throws ApiError
     */
    public static getLeaveBalances({
        employeeId,
        annee,
    }: {
        employeeId: string,
        annee: number,
    }): CancelablePromise<ApiResponseListLeaveBalanceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/employees/{employeeId}/leave-balances',
            path: {
                'employeeId': employeeId,
            },
            query: {
                'annee': annee,
            },
        });
    }
    /**
     * @returns ApiResponseListEmployeeMembershipResponse OK
     * @throws ApiError
     */
    public static listEmployees1({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListEmployeeMembershipResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/employees',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseListOrganizationRoleResponse OK
     * @throws ApiError
     */
    public static listRoles2(): CancelablePromise<ApiResponseListOrganizationRoleResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/employees/roles',
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static removeEmployee({
        membershipId,
    }: {
        membershipId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/employees/{membershipId}',
            path: {
                'membershipId': membershipId,
            },
        });
    }
}

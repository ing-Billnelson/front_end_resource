/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseRoleResponse } from '../models/ApiResponseRoleResponse';
import type { ApiResponseUserRoleAssignmentResponse } from '../models/ApiResponseUserRoleAssignmentResponse';
import type { AssignRoleToUserRequest } from '../models/AssignRoleToUserRequest';
import type { CreateRoleRequest } from '../models/CreateRoleRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RoleControllerService {
    /**
     * @returns ApiResponseRoleResponse OK
     * @throws ApiError
     */
    public static createRole({
        requestBody,
    }: {
        requestBody: CreateRoleRequest,
    }): CancelablePromise<ApiResponseRoleResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/roles',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseUserRoleAssignmentResponse OK
     * @throws ApiError
     */
    public static assignRole({
        requestBody,
    }: {
        requestBody: AssignRoleToUserRequest,
    }): CancelablePromise<ApiResponseUserRoleAssignmentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/roles/assignments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

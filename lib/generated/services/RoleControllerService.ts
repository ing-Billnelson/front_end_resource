/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseRoleResponse } from '../models/ApiResponseRoleResponse';
import type { ApiResponseUserRoleAssignmentResponse } from '../models/ApiResponseUserRoleAssignmentResponse';
import type { AssignRoleToUserRequest } from '../models/AssignRoleToUserRequest';
import type { CreateRoleRequest } from '../models/CreateRoleRequest';
import type { RoleResponse } from '../models/RoleResponse';
import type { UserRoleAssignmentResponse } from '../models/UserRoleAssignmentResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RoleControllerService {
    /**
     * @returns RoleResponse OK
     * @throws ApiError
     */
    public static listRoles(): CancelablePromise<Array<RoleResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/roles',
        });
    }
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
     * @returns UserRoleAssignmentResponse OK
     * @throws ApiError
     */
    public static listAssignments({
        userId,
    }: {
        userId: string,
    }): CancelablePromise<Array<UserRoleAssignmentResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/roles/assignments',
            query: {
                'userId': userId,
            },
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
    /**
     * @returns RoleResponse OK
     * @throws ApiError
     */
    public static getRole1({
        id,
    }: {
        id: string,
    }): CancelablePromise<RoleResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/roles/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns void
     * @throws ApiError
     */
    public static deleteRole1({
        id,
    }: {
        id: string,
    }): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/roles/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns void
     * @throws ApiError
     */
    public static revokeAssignment({
        id,
    }: {
        id: string,
    }): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/roles/assignments/{id}',
            path: {
                'id': id,
            },
        });
    }
}

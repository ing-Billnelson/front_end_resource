/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAdministrationGeneralOptionsResponse } from '../models/ApiResponseAdministrationGeneralOptionsResponse';
import type { ApiResponseAdministrationRoleResponse } from '../models/ApiResponseAdministrationRoleResponse';
import type { ApiResponseAdministrationUserRoleAssignmentResponse } from '../models/ApiResponseAdministrationUserRoleAssignmentResponse';
import type { ApiResponseAdministrativePlatformOptionsResponse } from '../models/ApiResponseAdministrativePlatformOptionsResponse';
import type { ApiResponseAgencyResponse } from '../models/ApiResponseAgencyResponse';
import type { ApiResponseBusinessActorResponse } from '../models/ApiResponseBusinessActorResponse';
import type { ApiResponseListAdministrationAuditResponse } from '../models/ApiResponseListAdministrationAuditResponse';
import type { ApiResponseListAdministrationPermissionResponse } from '../models/ApiResponseListAdministrationPermissionResponse';
import type { ApiResponseListAdministrationRoleResponse } from '../models/ApiResponseListAdministrationRoleResponse';
import type { ApiResponseListAdministrationUserRoleAssignmentResponse } from '../models/ApiResponseListAdministrationUserRoleAssignmentResponse';
import type { ApiResponseListAdministrativeRoleTemplateResponse } from '../models/ApiResponseListAdministrativeRoleTemplateResponse';
import type { ApiResponseListAgencyResponse } from '../models/ApiResponseListAgencyResponse';
import type { ApiResponseListBusinessActorResponse } from '../models/ApiResponseListBusinessActorResponse';
import type { ApiResponseListOrganizationResponse } from '../models/ApiResponseListOrganizationResponse';
import type { ApiResponseOrganizationResponse } from '../models/ApiResponseOrganizationResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { AssignAdministrativeRoleRequest } from '../models/AssignAdministrativeRoleRequest';
import type { CloneAdministrativeRoleRequest } from '../models/CloneAdministrativeRoleRequest';
import type { CreateAdministrativeRoleRequest } from '../models/CreateAdministrativeRoleRequest';
import type { GovernanceActionRequest } from '../models/GovernanceActionRequest';
import type { ReplaceRolePermissionsRequest } from '../models/ReplaceRolePermissionsRequest';
import type { UpdateAdministrativeGeneralOptionsRequest } from '../models/UpdateAdministrativeGeneralOptionsRequest';
import type { UpdateAdministrativePlatformOptionsRequest } from '../models/UpdateAdministrativePlatformOptionsRequest';
import type { UpdateAdministrativeRoleRequest } from '../models/UpdateAdministrativeRoleRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AdministrationControllerService {
    /**
     * @returns ApiResponseAdministrativePlatformOptionsResponse OK
     * @throws ApiError
     */
    public static getPlatformOptions(): CancelablePromise<ApiResponseAdministrativePlatformOptionsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/settings/platform-options',
        });
    }
    /**
     * @returns ApiResponseAdministrativePlatformOptionsResponse OK
     * @throws ApiError
     */
    public static updatePlatformOptions({
        requestBody,
    }: {
        requestBody: UpdateAdministrativePlatformOptionsRequest,
    }): CancelablePromise<ApiResponseAdministrativePlatformOptionsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/administration/settings/platform-options',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAdministrationGeneralOptionsResponse OK
     * @throws ApiError
     */
    public static getGeneralOptions(): CancelablePromise<ApiResponseAdministrationGeneralOptionsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/settings/general-options',
        });
    }
    /**
     * @returns ApiResponseAdministrationGeneralOptionsResponse OK
     * @throws ApiError
     */
    public static updateGeneralOptions({
        requestBody,
    }: {
        requestBody: UpdateAdministrativeGeneralOptionsRequest,
    }): CancelablePromise<ApiResponseAdministrationGeneralOptionsResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/administration/settings/general-options',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static replaceRolePermissions({
        roleId,
        requestBody,
    }: {
        roleId: string,
        requestBody: ReplaceRolePermissionsRequest,
    }): CancelablePromise<ApiResponseAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/administration/roles/{roleId}/permissions',
            path: {
                'roleId': roleId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAdministrationUserRoleAssignmentResponse OK
     * @throws ApiError
     */
    public static listUserRoles({
        userId,
    }: {
        userId: string,
    }): CancelablePromise<ApiResponseListAdministrationUserRoleAssignmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/users/{userId}/roles',
            path: {
                'userId': userId,
            },
        });
    }
    /**
     * @returns ApiResponseAdministrationUserRoleAssignmentResponse OK
     * @throws ApiError
     */
    public static assignRole1({
        userId,
        requestBody,
    }: {
        userId: string,
        requestBody: AssignAdministrativeRoleRequest,
    }): CancelablePromise<ApiResponseAdministrationUserRoleAssignmentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/users/{userId}/roles',
            path: {
                'userId': userId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static listRoles1(): CancelablePromise<ApiResponseListAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/roles',
        });
    }
    /**
     * @returns ApiResponseAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static createRole1({
        requestBody,
    }: {
        requestBody: CreateAdministrativeRoleRequest,
    }): CancelablePromise<ApiResponseAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/roles',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static cloneRole({
        roleId,
        requestBody,
    }: {
        roleId: string,
        requestBody: CloneAdministrativeRoleRequest,
    }): CancelablePromise<ApiResponseAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/roles/{roleId}/clone',
            path: {
                'roleId': roleId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static provisionDefaultRoles(): CancelablePromise<ApiResponseListAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/roles/defaults',
        });
    }
    /**
     * @returns ApiResponseOrganizationResponse OK
     * @throws ApiError
     */
    public static governOrganization({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: GovernanceActionRequest,
    }): CancelablePromise<ApiResponseOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/governance/organizations/{organizationId}',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseBusinessActorResponse OK
     * @throws ApiError
     */
    public static governBusinessActor({
        businessActorId,
        requestBody,
    }: {
        businessActorId: string,
        requestBody: GovernanceActionRequest,
    }): CancelablePromise<ApiResponseBusinessActorResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/governance/business-actors/{businessActorId}',
            path: {
                'businessActorId': businessActorId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAgencyResponse OK
     * @throws ApiError
     */
    public static governAgency({
        agencyId,
        requestBody,
    }: {
        agencyId: string,
        requestBody: GovernanceActionRequest,
    }): CancelablePromise<ApiResponseAgencyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/governance/agencies/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static getRole({
        roleId,
    }: {
        roleId: string,
    }): CancelablePromise<ApiResponseAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/roles/{roleId}',
            path: {
                'roleId': roleId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteRole({
        roleId,
    }: {
        roleId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/administration/roles/{roleId}',
            path: {
                'roleId': roleId,
            },
        });
    }
    /**
     * @returns ApiResponseAdministrationRoleResponse OK
     * @throws ApiError
     */
    public static updateRole({
        roleId,
        requestBody,
    }: {
        roleId: string,
        requestBody: UpdateAdministrativeRoleRequest,
    }): CancelablePromise<ApiResponseAdministrationRoleResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/administration/roles/{roleId}',
            path: {
                'roleId': roleId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAdministrativeRoleTemplateResponse OK
     * @throws ApiError
     */
    public static listRoleTemplates(): CancelablePromise<ApiResponseListAdministrativeRoleTemplateResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/role-templates',
        });
    }
    /**
     * @returns ApiResponseListAdministrationPermissionResponse OK
     * @throws ApiError
     */
    public static listPermissions(): CancelablePromise<ApiResponseListAdministrationPermissionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/permissions',
        });
    }
    /**
     * @returns ApiResponseListOrganizationResponse OK
     * @throws ApiError
     */
    public static listGovernedOrganizations({
        status,
    }: {
        status?: string,
    }): CancelablePromise<ApiResponseListOrganizationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/governance/organizations',
            query: {
                'status': status,
            },
        });
    }
    /**
     * @returns ApiResponseListBusinessActorResponse OK
     * @throws ApiError
     */
    public static listBusinessActors({
        status,
    }: {
        status?: string,
    }): CancelablePromise<ApiResponseListBusinessActorResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/governance/business-actors',
            query: {
                'status': status,
            },
        });
    }
    /**
     * @returns ApiResponseListAgencyResponse OK
     * @throws ApiError
     */
    public static listGovernedAgencies({
        organizationId,
        status,
    }: {
        organizationId?: string,
        status?: string,
    }): CancelablePromise<ApiResponseListAgencyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/governance/agencies',
            query: {
                'organizationId': organizationId,
                'status': status,
            },
        });
    }
    /**
     * @returns ApiResponseListAdministrationAuditResponse OK
     * @throws ApiError
     */
    public static listAudit({
        limit = 50,
    }: {
        limit?: number,
    }): CancelablePromise<ApiResponseListAdministrationAuditResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/audit',
            query: {
                'limit': limit,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static revokeRole({
        userId,
        assignmentId,
    }: {
        userId: string,
        assignmentId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/administration/users/{userId}/roles/{assignmentId}',
            path: {
                'userId': userId,
                'assignmentId': assignmentId,
            },
        });
    }
}

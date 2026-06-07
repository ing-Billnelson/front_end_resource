/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseGeneralizedInventoryView } from '../models/ApiResponseGeneralizedInventoryView';
import type { ApiResponseOperationalSiteView } from '../models/ApiResponseOperationalSiteView';
import type { ApiResponseServiceWorkspaceView } from '../models/ApiResponseServiceWorkspaceView';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OperationalWorkspaceControllerService {
    /**
     * @returns ApiResponseOperationalSiteView OK
     * @throws ApiError
     */
    public static warehouseOperationalSite({
        warehouseId,
    }: {
        warehouseId: string,
    }): CancelablePromise<ApiResponseOperationalSiteView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/warehouses/{warehouseId}/operational-site',
            path: {
                'warehouseId': warehouseId,
            },
        });
    }
    /**
     * @returns ApiResponseGeneralizedInventoryView OK
     * @throws ApiError
     */
    public static warehouseInventory({
        warehouseId,
    }: {
        warehouseId: string,
    }): CancelablePromise<ApiResponseGeneralizedInventoryView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/warehouses/{warehouseId}/generalized-inventory',
            path: {
                'warehouseId': warehouseId,
            },
        });
    }
    /**
     * @returns ApiResponseServiceWorkspaceView OK
     * @throws ApiError
     */
    public static serviceWorkspace({
        organizationId,
        workspaceCode,
    }: {
        organizationId: string,
        workspaceCode: string,
    }): CancelablePromise<ApiResponseServiceWorkspaceView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/service-workspaces/{workspaceCode}',
            path: {
                'organizationId': organizationId,
                'workspaceCode': workspaceCode,
            },
        });
    }
    /**
     * @returns ApiResponseGeneralizedInventoryView OK
     * @throws ApiError
     */
    public static organizationInventory({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseGeneralizedInventoryView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/generalized-inventory',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseOperationalSiteView OK
     * @throws ApiError
     */
    public static agencyOperationalSite({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId: string,
    }): CancelablePromise<ApiResponseOperationalSiteView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/operational-site',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseGeneralizedInventoryView OK
     * @throws ApiError
     */
    public static agencyInventory({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId: string,
    }): CancelablePromise<ApiResponseGeneralizedInventoryView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/generalized-inventory',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
}

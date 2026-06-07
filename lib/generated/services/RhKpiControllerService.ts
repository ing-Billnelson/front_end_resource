/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListRhKpiSnapshotResponse } from '../models/ApiResponseListRhKpiSnapshotResponse';
import type { ApiResponseRhKpiSnapshotResponse } from '../models/ApiResponseRhKpiSnapshotResponse';
import type { CreateRhKpiSnapshotRequest } from '../models/CreateRhKpiSnapshotRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RhKpiControllerService {
    /**
     * @returns ApiResponseListRhKpiSnapshotResponse OK
     * @throws ApiError
     */
    public static list9({
        orgId,
    }: {
        orgId: string,
    }): CancelablePromise<ApiResponseListRhKpiSnapshotResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/kpi',
            query: {
                'orgId': orgId,
            },
        });
    }
    /**
     * @returns ApiResponseRhKpiSnapshotResponse OK
     * @throws ApiError
     */
    public static create9({
        requestBody,
    }: {
        requestBody: CreateRhKpiSnapshotRequest,
    }): CancelablePromise<ApiResponseRhKpiSnapshotResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/kpi',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseRhKpiSnapshotResponse OK
     * @throws ApiError
     */
    public static get7({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseRhKpiSnapshotResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/kpi/{id}',
            path: {
                'id': id,
            },
        });
    }
}

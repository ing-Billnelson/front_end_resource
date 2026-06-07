/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListMissionOrderResponse } from '../models/ApiResponseListMissionOrderResponse';
import type { ApiResponseMissionOrderResponse } from '../models/ApiResponseMissionOrderResponse';
import type { CreateMissionOrderRequest } from '../models/CreateMissionOrderRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class MissionOrderControllerService {
    /**
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static startMissionOrder({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/mission-orders/{id}/start',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static completeMissionOrder({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/mission-orders/{id}/complete',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static cancelMissionOrder({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/mission-orders/{id}/cancel',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static approveMissionOrder({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/mission-orders/{id}/approve',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseListMissionOrderResponse OK
     * @throws ApiError
     */
    public static listMissionOrders({
        employeeId,
    }: {
        employeeId: string,
    }): CancelablePromise<ApiResponseListMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/mission-orders',
            query: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static createMissionOrder({
        requestBody,
    }: {
        requestBody: CreateMissionOrderRequest,
    }): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/mission-orders',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseMissionOrderResponse OK
     * @throws ApiError
     */
    public static getMissionOrder({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseMissionOrderResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/mission-orders/{id}',
            path: {
                'id': id,
            },
        });
    }
}

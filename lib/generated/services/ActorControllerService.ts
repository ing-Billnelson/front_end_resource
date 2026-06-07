/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseActorResponse } from '../models/ApiResponseActorResponse';
import type { ApiResponseBusinessActorResponse } from '../models/ApiResponseBusinessActorResponse';
import type { BusinessActorRequest } from '../models/BusinessActorRequest';
import type { CreateActorRequest } from '../models/CreateActorRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ActorControllerService {
    /**
     * @returns ApiResponseBusinessActorResponse OK
     * @throws ApiError
     */
    public static getMyBusinessActorProfile(): CancelablePromise<ApiResponseBusinessActorResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/actors/me',
        });
    }
    /**
     * @returns ApiResponseBusinessActorResponse OK
     * @throws ApiError
     */
    public static updateMyBusinessActorProfile({
        requestBody,
    }: {
        requestBody: BusinessActorRequest,
    }): CancelablePromise<ApiResponseBusinessActorResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/actors/me',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseActorResponse OK
     * @throws ApiError
     */
    public static createActor({
        requestBody,
    }: {
        requestBody: CreateActorRequest,
    }): CancelablePromise<ApiResponseActorResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/actors',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseBusinessActorResponse OK
     * @throws ApiError
     */
    public static onboardBusinessActor({
        requestBody,
    }: {
        requestBody: BusinessActorRequest,
    }): CancelablePromise<ApiResponseBusinessActorResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/actors/onboarding',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseBusinessActorResponse OK
     * @throws ApiError
     */
    public static reactivateMyBusinessActorProfile(): CancelablePromise<ApiResponseBusinessActorResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/actors/me/reactivate',
        });
    }
}

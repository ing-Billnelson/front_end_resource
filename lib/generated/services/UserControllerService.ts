/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseUserAccountResponse } from '../models/ApiResponseUserAccountResponse';
import type { UpdateIdentityOnboardingRequest } from '../models/UpdateIdentityOnboardingRequest';
import type { UpdateOnboardingRequest } from '../models/UpdateOnboardingRequest';
import type { UpdatePlanRequest } from '../models/UpdatePlanRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UserControllerService {
    /**
     * @returns ApiResponseUserAccountResponse OK
     * @throws ApiError
     */
    public static updateMyPlan({
        requestBody,
    }: {
        requestBody: UpdatePlanRequest,
    }): CancelablePromise<ApiResponseUserAccountResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/users/me/plan',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseUserAccountResponse OK
     * @throws ApiError
     */
    public static updateOnboarding({
        requestBody,
    }: {
        requestBody: UpdateOnboardingRequest,
    }): CancelablePromise<ApiResponseUserAccountResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/users/me/onboarding',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseUserAccountResponse OK
     * @throws ApiError
     */
    public static updateIdentityOnboarding({
        requestBody,
    }: {
        requestBody: UpdateIdentityOnboardingRequest,
    }): CancelablePromise<ApiResponseUserAccountResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/users/me/identity-onboarding',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseUserAccountResponse OK
     * @throws ApiError
     */
    public static getMe(): CancelablePromise<ApiResponseUserAccountResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/me',
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListSocialDeclarationResponse } from '../models/ApiResponseListSocialDeclarationResponse';
import type { ApiResponseSocialDeclarationResponse } from '../models/ApiResponseSocialDeclarationResponse';
import type { CreateSocialDeclarationRequest } from '../models/CreateSocialDeclarationRequest';
import type { GenerateRequest } from '../models/GenerateRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SocialDeclarationControllerService {
    /**
     * @returns ApiResponseSocialDeclarationResponse OK
     * @throws ApiError
     */
    public static submit({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseSocialDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/declarations/{id}/submit',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseSocialDeclarationResponse OK
     * @throws ApiError
     */
    public static generate({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: GenerateRequest,
    }): CancelablePromise<ApiResponseSocialDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/declarations/{id}/generate',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseSocialDeclarationResponse OK
     * @throws ApiError
     */
    public static acknowledge({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseSocialDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/declarations/{id}/acknowledge',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseListSocialDeclarationResponse OK
     * @throws ApiError
     */
    public static list10({
        orgId,
    }: {
        orgId: string,
    }): CancelablePromise<ApiResponseListSocialDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/declarations',
            query: {
                'orgId': orgId,
            },
        });
    }
    /**
     * @returns ApiResponseSocialDeclarationResponse OK
     * @throws ApiError
     */
    public static create10({
        requestBody,
    }: {
        requestBody: CreateSocialDeclarationRequest,
    }): CancelablePromise<ApiResponseSocialDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/declarations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseSocialDeclarationResponse OK
     * @throws ApiError
     */
    public static get8({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseSocialDeclarationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/declarations/{id}',
            path: {
                'id': id,
            },
        });
    }
}

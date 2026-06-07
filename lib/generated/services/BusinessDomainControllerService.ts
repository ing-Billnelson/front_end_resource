/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBusinessDomainResponse } from '../models/ApiResponseBusinessDomainResponse';
import type { ApiResponseListBusinessDomainResponse } from '../models/ApiResponseListBusinessDomainResponse';
import type { CreateBusinessDomainRequest } from '../models/CreateBusinessDomainRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BusinessDomainControllerService {
    /**
     * @returns ApiResponseListBusinessDomainResponse OK
     * @throws ApiError
     */
    public static listDomains(): CancelablePromise<ApiResponseListBusinessDomainResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/business-domains',
        });
    }
    /**
     * @returns ApiResponseBusinessDomainResponse OK
     * @throws ApiError
     */
    public static createDomain({
        requestBody,
    }: {
        requestBody: CreateBusinessDomainRequest,
    }): CancelablePromise<ApiResponseBusinessDomainResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/business-domains',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

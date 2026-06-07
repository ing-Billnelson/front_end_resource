/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListProductResponse } from '../models/ApiResponseListProductResponse';
import type { ApiResponseListProductSearchResponse } from '../models/ApiResponseListProductSearchResponse';
import type { ApiResponseProductResponse } from '../models/ApiResponseProductResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateProductRequest } from '../models/CreateProductRequest';
import type { UpdateProductRequest } from '../models/UpdateProductRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProductControllerService {
    /**
     * @returns ApiResponseListProductResponse OK
     * @throws ApiError
     */
    public static listProducts({
        organizationId,
        familyCode,
        status,
    }: {
        organizationId: string,
        familyCode?: string,
        status?: string,
    }): CancelablePromise<ApiResponseListProductResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products',
            query: {
                'organizationId': organizationId,
                'familyCode': familyCode,
                'status': status,
            },
        });
    }
    /**
     * @returns ApiResponseProductResponse OK
     * @throws ApiError
     */
    public static createProduct({
        requestBody,
    }: {
        requestBody: CreateProductRequest,
    }): CancelablePromise<ApiResponseProductResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/products',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseProductResponse OK
     * @throws ApiError
     */
    public static getProduct({
        productId,
    }: {
        productId: string,
    }): CancelablePromise<ApiResponseProductResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{productId}',
            path: {
                'productId': productId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteProduct({
        productId,
    }: {
        productId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/products/{productId}',
            path: {
                'productId': productId,
            },
        });
    }
    /**
     * @returns ApiResponseProductResponse OK
     * @throws ApiError
     */
    public static updateProduct({
        productId,
        requestBody,
    }: {
        productId: string,
        requestBody: UpdateProductRequest,
    }): CancelablePromise<ApiResponseProductResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/products/{productId}',
            path: {
                'productId': productId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListProductSearchResponse OK
     * @throws ApiError
     */
    public static searchProducts({
        organizationId,
        q,
        familyCode,
        status,
    }: {
        organizationId: string,
        q: string,
        familyCode?: string,
        status?: string,
    }): CancelablePromise<ApiResponseListProductSearchResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/search',
            query: {
                'organizationId': organizationId,
                'q': q,
                'familyCode': familyCode,
                'status': status,
            },
        });
    }
}

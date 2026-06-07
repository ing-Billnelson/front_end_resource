/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListProductCategoryResponse } from '../models/ApiResponseListProductCategoryResponse';
import type { ApiResponseListProductPriceResponse } from '../models/ApiResponseListProductPriceResponse';
import type { ApiResponseProductCategoryResponse } from '../models/ApiResponseProductCategoryResponse';
import type { ApiResponseProductPriceResponse } from '../models/ApiResponseProductPriceResponse';
import type { CreateProductCategoryRequest } from '../models/CreateProductCategoryRequest';
import type { DefineProductPriceRequest } from '../models/DefineProductPriceRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProductCatalogControllerService {
    /**
     * @returns ApiResponseListProductPriceResponse OK
     * @throws ApiError
     */
    public static listPrices({
        productId,
    }: {
        productId: string,
    }): CancelablePromise<ApiResponseListProductPriceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{productId}/prices',
            path: {
                'productId': productId,
            },
        });
    }
    /**
     * @returns ApiResponseProductPriceResponse OK
     * @throws ApiError
     */
    public static definePrice({
        productId,
        requestBody,
    }: {
        productId: string,
        requestBody: DefineProductPriceRequest,
    }): CancelablePromise<ApiResponseProductPriceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/products/{productId}/prices',
            path: {
                'productId': productId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListProductCategoryResponse OK
     * @throws ApiError
     */
    public static listCategories({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListProductCategoryResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/product-categories',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseProductCategoryResponse OK
     * @throws ApiError
     */
    public static createCategory({
        requestBody,
    }: {
        requestBody: CreateProductCategoryRequest,
    }): CancelablePromise<ApiResponseProductCategoryResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/product-categories',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseProductPriceResponse OK
     * @throws ApiError
     */
    public static resolveEffectivePrice({
        productId,
        priceType,
        at,
    }: {
        productId: string,
        priceType: string,
        at?: string,
    }): CancelablePromise<ApiResponseProductPriceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{productId}/prices/effective',
            path: {
                'productId': productId,
            },
            query: {
                'priceType': priceType,
                'at': at,
            },
        });
    }
}

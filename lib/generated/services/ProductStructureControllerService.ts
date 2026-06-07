/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddVariantAttributeRequest } from '../models/AddVariantAttributeRequest';
import type { ApiResponseBatchResponse } from '../models/ApiResponseBatchResponse';
import type { ApiResponseCategoryI18nResponse } from '../models/ApiResponseCategoryI18nResponse';
import type { ApiResponseListBatchResponse } from '../models/ApiResponseListBatchResponse';
import type { ApiResponseListCategoryI18nResponse } from '../models/ApiResponseListCategoryI18nResponse';
import type { ApiResponseListMediaAssetResponse } from '../models/ApiResponseListMediaAssetResponse';
import type { ApiResponseListVariantAttributeResponse } from '../models/ApiResponseListVariantAttributeResponse';
import type { ApiResponseListVariantPriceResponse } from '../models/ApiResponseListVariantPriceResponse';
import type { ApiResponseListVariantResponse } from '../models/ApiResponseListVariantResponse';
import type { ApiResponseMediaAssetResponse } from '../models/ApiResponseMediaAssetResponse';
import type { ApiResponseProductSpecResponse } from '../models/ApiResponseProductSpecResponse';
import type { ApiResponseVariantAttributeResponse } from '../models/ApiResponseVariantAttributeResponse';
import type { ApiResponseVariantPriceResponse } from '../models/ApiResponseVariantPriceResponse';
import type { ApiResponseVariantResponse } from '../models/ApiResponseVariantResponse';
import type { CreateBatchRequest } from '../models/CreateBatchRequest';
import type { CreateMediaAssetRequest } from '../models/CreateMediaAssetRequest';
import type { CreateVariantRequest } from '../models/CreateVariantRequest';
import type { DefineVariantPriceRequest } from '../models/DefineVariantPriceRequest';
import type { UpsertCategoryTranslationRequest } from '../models/UpsertCategoryTranslationRequest';
import type { UpsertProductSpecRequest } from '../models/UpsertProductSpecRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProductStructureControllerService {
    /**
     * @returns ApiResponseProductSpecResponse OK
     * @throws ApiError
     */
    public static getProductSpec({
        productId,
    }: {
        productId: string,
    }): CancelablePromise<ApiResponseProductSpecResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{productId}/spec',
            path: {
                'productId': productId,
            },
        });
    }
    /**
     * @returns ApiResponseProductSpecResponse OK
     * @throws ApiError
     */
    public static upsertProductSpec({
        productId,
        requestBody,
    }: {
        productId: string,
        requestBody: UpsertProductSpecRequest,
    }): CancelablePromise<ApiResponseProductSpecResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/products/{productId}/spec',
            path: {
                'productId': productId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListVariantPriceResponse OK
     * @throws ApiError
     */
    public static listVariantPrices({
        variantId,
    }: {
        variantId: string,
    }): CancelablePromise<ApiResponseListVariantPriceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/variants/{variantId}/prices',
            path: {
                'variantId': variantId,
            },
        });
    }
    /**
     * @returns ApiResponseVariantPriceResponse OK
     * @throws ApiError
     */
    public static defineVariantPrice({
        variantId,
        requestBody,
    }: {
        variantId: string,
        requestBody: DefineVariantPriceRequest,
    }): CancelablePromise<ApiResponseVariantPriceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/variants/{variantId}/prices',
            path: {
                'variantId': variantId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListVariantAttributeResponse OK
     * @throws ApiError
     */
    public static listVariantAttributes({
        variantId,
    }: {
        variantId: string,
    }): CancelablePromise<ApiResponseListVariantAttributeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/variants/{variantId}/attributes',
            path: {
                'variantId': variantId,
            },
        });
    }
    /**
     * @returns ApiResponseVariantAttributeResponse OK
     * @throws ApiError
     */
    public static addVariantAttribute({
        variantId,
        requestBody,
    }: {
        variantId: string,
        requestBody: AddVariantAttributeRequest,
    }): CancelablePromise<ApiResponseVariantAttributeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/variants/{variantId}/attributes',
            path: {
                'variantId': variantId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListVariantResponse OK
     * @throws ApiError
     */
    public static listVariants({
        productId,
    }: {
        productId: string,
    }): CancelablePromise<ApiResponseListVariantResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{productId}/variants',
            path: {
                'productId': productId,
            },
        });
    }
    /**
     * @returns ApiResponseVariantResponse OK
     * @throws ApiError
     */
    public static createVariant({
        productId,
        requestBody,
    }: {
        productId: string,
        requestBody: CreateVariantRequest,
    }): CancelablePromise<ApiResponseVariantResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/products/{productId}/variants',
            path: {
                'productId': productId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListBatchResponse OK
     * @throws ApiError
     */
    public static listBatches({
        productId,
    }: {
        productId: string,
    }): CancelablePromise<ApiResponseListBatchResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{productId}/batches',
            path: {
                'productId': productId,
            },
        });
    }
    /**
     * @returns ApiResponseBatchResponse OK
     * @throws ApiError
     */
    public static createBatch1({
        productId,
        requestBody,
    }: {
        productId: string,
        requestBody: CreateBatchRequest,
    }): CancelablePromise<ApiResponseBatchResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/products/{productId}/batches',
            path: {
                'productId': productId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListCategoryI18nResponse OK
     * @throws ApiError
     */
    public static listCategoryTranslations({
        categoryId,
    }: {
        categoryId: string,
    }): CancelablePromise<ApiResponseListCategoryI18nResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/product-categories/{categoryId}/translations',
            path: {
                'categoryId': categoryId,
            },
        });
    }
    /**
     * @returns ApiResponseCategoryI18nResponse OK
     * @throws ApiError
     */
    public static upsertCategoryTranslation({
        categoryId,
        requestBody,
    }: {
        categoryId: string,
        requestBody: UpsertCategoryTranslationRequest,
    }): CancelablePromise<ApiResponseCategoryI18nResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/product-categories/{categoryId}/translations',
            path: {
                'categoryId': categoryId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListMediaAssetResponse OK
     * @throws ApiError
     */
    public static listMediaAssets({
        targetType,
        targetId,
    }: {
        targetType: string,
        targetId: string,
    }): CancelablePromise<ApiResponseListMediaAssetResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/media-assets',
            query: {
                'targetType': targetType,
                'targetId': targetId,
            },
        });
    }
    /**
     * @returns ApiResponseMediaAssetResponse OK
     * @throws ApiError
     */
    public static createMediaAsset({
        requestBody,
    }: {
        requestBody: CreateMediaAssetRequest,
    }): CancelablePromise<ApiResponseMediaAssetResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/media-assets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseVariantPriceResponse OK
     * @throws ApiError
     */
    public static resolveEffectiveVariantPrice({
        variantId,
        priceType,
        at,
    }: {
        variantId: string,
        priceType: string,
        at?: string,
    }): CancelablePromise<ApiResponseVariantPriceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/variants/{variantId}/prices/effective',
            path: {
                'variantId': variantId,
            },
            query: {
                'priceType': priceType,
                'at': at,
            },
        });
    }
}

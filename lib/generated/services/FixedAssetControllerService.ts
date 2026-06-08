/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FixedAsset } from '../models/FixedAsset';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class FixedAssetControllerService {
    /**
     * @returns FixedAsset OK
     * @throws ApiError
     */
    public static findById({
        id,
    }: {
        id: string,
    }): CancelablePromise<FixedAsset> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/fixed-assets/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns FixedAsset OK
     * @throws ApiError
     */
    public static update8({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: FixedAsset,
    }): CancelablePromise<FixedAsset> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/fixed-assets/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static delete6({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/fixed-assets/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns FixedAsset OK
     * @throws ApiError
     */
    public static findAll({
        status,
    }: {
        status?: string,
    }): CancelablePromise<Array<FixedAsset>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/fixed-assets',
            query: {
                'status': status,
            },
        });
    }
    /**
     * @returns FixedAsset OK
     * @throws ApiError
     */
    public static create24({
        requestBody,
    }: {
        requestBody: FixedAsset,
    }): CancelablePromise<FixedAsset> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/fixed-assets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns FixedAsset OK
     * @throws ApiError
     */
    public static sell({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: FixedAsset,
    }): CancelablePromise<FixedAsset> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/fixed-assets/{id}/sell',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns FixedAsset OK
     * @throws ApiError
     */
    public static discard({
        id,
    }: {
        id: string,
    }): CancelablePromise<FixedAsset> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/fixed-assets/{id}/discard',
            path: {
                'id': id,
            },
        });
    }
}

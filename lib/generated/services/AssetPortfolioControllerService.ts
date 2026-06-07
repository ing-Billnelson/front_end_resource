/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAssetPortfolioView } from '../models/ApiResponseAssetPortfolioView';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AssetPortfolioControllerService {
    /**
     * @returns ApiResponseAssetPortfolioView OK
     * @throws ApiError
     */
    public static warehousePortfolio({
        warehouseId,
    }: {
        warehouseId: string,
    }): CancelablePromise<ApiResponseAssetPortfolioView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/warehouses/{warehouseId}/asset-portfolio',
            path: {
                'warehouseId': warehouseId,
            },
        });
    }
    /**
     * @returns ApiResponseAssetPortfolioView OK
     * @throws ApiError
     */
    public static organizationPortfolio({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseAssetPortfolioView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/asset-portfolio',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseAssetPortfolioView OK
     * @throws ApiError
     */
    public static agencyPortfolio({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId: string,
    }): CancelablePromise<ApiResponseAssetPortfolioView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/agencies/{agencyId}/asset-portfolio',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Currency } from '../models/Currency';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CurrencyControllerService {
    /**
     * @returns Currency OK
     * @throws ApiError
     */
    public static getCurrency2({
        id,
    }: {
        id: string,
    }): CancelablePromise<Currency> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/currencies/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns Currency OK
     * @throws ApiError
     */
    public static updateCurrency2({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: Currency,
    }): CancelablePromise<Currency> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/currencies/{id}',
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
    public static deleteCurrency2({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/currencies/{id}',
            path: {
                'id': id,
            },
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Budget } from '../models/Budget';
import type { BudgetVsRealise } from '../models/BudgetVsRealise';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BudgetControllerService {
    /**
     * @returns Budget OK
     * @throws ApiError
     */
    public static findById1({
        id,
    }: {
        id: string,
    }): CancelablePromise<Budget> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/budgets/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns Budget OK
     * @throws ApiError
     */
    public static update9({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: Budget,
    }): CancelablePromise<Budget> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/budgets/{id}',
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
    public static delete7({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/budgets/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns Budget OK
     * @throws ApiError
     */
    public static create25({
        requestBody,
    }: {
        requestBody: Budget,
    }): CancelablePromise<Budget> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/budgets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns Budget OK
     * @throws ApiError
     */
    public static findByPeriode({
        periodeId,
    }: {
        periodeId: string,
    }): CancelablePromise<Array<Budget>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/budgets/periode/{periodeId}',
            path: {
                'periodeId': periodeId,
            },
        });
    }
    /**
     * @returns Budget OK
     * @throws ApiError
     */
    public static findByExercice({
        exerciceId,
    }: {
        exerciceId: string,
    }): CancelablePromise<Array<Budget>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/budgets/exercice/{exerciceId}',
            path: {
                'exerciceId': exerciceId,
            },
        });
    }
    /**
     * @returns BudgetVsRealise OK
     * @throws ApiError
     */
    public static getBudgetVsRealise({
        exerciceId,
    }: {
        exerciceId: string,
    }): CancelablePromise<BudgetVsRealise> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/budgets/exercice/{exerciceId}/vs-realise',
            path: {
                'exerciceId': exerciceId,
            },
        });
    }
}

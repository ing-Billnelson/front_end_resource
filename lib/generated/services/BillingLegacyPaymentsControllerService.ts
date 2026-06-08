/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreatePaymentRequest } from '../models/CreatePaymentRequest';
import type { PaymentView } from '../models/PaymentView';
import type { UpdatePaymentRequest } from '../models/UpdatePaymentRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BillingLegacyPaymentsControllerService {
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static getById({
        id,
    }: {
        id: string,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/paiement/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static update7({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdatePaymentRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/paiement/{id}',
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
    public static delete5({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/paiement/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static list12(): CancelablePromise<Array<PaymentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/paiement',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static create16({
        requestBody,
    }: {
        requestBody: CreatePaymentRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/paiement',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static listByInvoice({
        factureId,
    }: {
        factureId: string,
    }): CancelablePromise<Array<PaymentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/paiement/facture/{factureId}',
            path: {
                'factureId': factureId,
            },
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static listByClient2({
        clientId,
    }: {
        clientId: string,
    }): CancelablePromise<Array<PaymentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/paiement/client/{clientId}',
            path: {
                'clientId': clientId,
            },
        });
    }
}

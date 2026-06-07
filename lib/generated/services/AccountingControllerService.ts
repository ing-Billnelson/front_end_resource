/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseInvoiceResponse } from '../models/ApiResponseInvoiceResponse';
import type { ApiResponseListInvoiceResponse } from '../models/ApiResponseListInvoiceResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateInvoiceRequest } from '../models/CreateInvoiceRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingControllerService {
    /**
     * @returns ApiResponseInvoiceResponse OK
     * @throws ApiError
     */
    public static postInvoice({
        invoiceId,
    }: {
        invoiceId: string,
    }): CancelablePromise<ApiResponseInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/invoices/{invoiceId}/validate',
            path: {
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @returns ApiResponseInvoiceResponse OK
     * @throws ApiError
     */
    public static postInvoice1({
        invoiceId,
    }: {
        invoiceId: string,
    }): CancelablePromise<ApiResponseInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/invoices/{invoiceId}/post',
            path: {
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @returns ApiResponseListInvoiceResponse OK
     * @throws ApiError
     */
    public static listInvoices({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/invoices',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseInvoiceResponse OK
     * @throws ApiError
     */
    public static createInvoice({
        requestBody,
    }: {
        requestBody: CreateInvoiceRequest,
    }): CancelablePromise<ApiResponseInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/invoices',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseInvoiceResponse OK
     * @throws ApiError
     */
    public static createInvoiceFromSalesOrder({
        orderId,
    }: {
        orderId: string,
    }): CancelablePromise<ApiResponseInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/invoices/from-orders/{orderId}',
            path: {
                'orderId': orderId,
            },
        });
    }
    /**
     * @returns ApiResponseInvoiceResponse OK
     * @throws ApiError
     */
    public static getInvoice({
        invoiceId,
    }: {
        invoiceId: string,
    }): CancelablePromise<ApiResponseInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/invoices/{invoiceId}',
            path: {
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteInvoice({
        invoiceId,
    }: {
        invoiceId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/invoices/{invoiceId}',
            path: {
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @returns ApiResponseInvoiceResponse OK
     * @throws ApiError
     */
    public static updateInvoice({
        invoiceId,
        requestBody,
    }: {
        invoiceId: string,
        requestBody: CreateInvoiceRequest,
    }): CancelablePromise<ApiResponseInvoiceResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/accounting/invoices/{invoiceId}',
            path: {
                'invoiceId': invoiceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CommercialDocumentView } from '../models/CommercialDocumentView';
import type { CreateCommercialDocumentRequest } from '../models/CreateCommercialDocumentRequest';
import type { PaymentView } from '../models/PaymentView';
import type { RecordBankSettlementRequest } from '../models/RecordBankSettlementRequest';
import type { RecordCashierPaymentRequest } from '../models/RecordCashierPaymentRequest';
import type { SyncDocumentToAccountingRequest } from '../models/SyncDocumentToAccountingRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BillingLegacyDocumentsControllerService {
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static get({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/facturation/bon-receptions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static update({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/facturation/bon-receptions/{id}',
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
    public static delete({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/facturation/bon-receptions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static get1({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/facturation/note-credits/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static update1({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/facturation/note-credits/{id}',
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
    public static delete1({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/facturation/note-credits/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static get2({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/facture-fournisseurs/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static update2({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/facture-fournisseurs/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static get3({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/factures-proforma/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static update3({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/factures-proforma/{id}',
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
    public static delete2({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/factures-proforma/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static get4({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/bons-livraison/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static update4({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/bons-livraison/{id}',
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
    public static delete3({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/bons-livraison/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static get5({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/bon-commande/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static update5({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/bon-commande/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static get6({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/bons-achat/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static update6({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/bons-achat/{id}',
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
    public static delete4({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/bons-achat/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToCashier({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/facturation/bon-receptions/{id}/sync/cashier-bill',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToCashier1({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/facturation/note-credits/{id}/sync/cashier-bill',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToCashier2({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/facture-fournisseurs/{id}/sync/cashier-bill',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToCashier3({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/factures-proforma/{id}/sync/cashier-bill',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToCashier4({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bons-livraison/{id}/sync/cashier-bill',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToCashier5({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bon-commande/{id}/sync/cashier-bill',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToCashier6({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bons-achat/{id}/sync/cashier-bill',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToAccounting({
        id,
        requestBody,
    }: {
        id: string,
        requestBody?: SyncDocumentToAccountingRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/facturation/bon-receptions/{id}/sync/accounting-invoice',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToAccounting1({
        id,
        requestBody,
    }: {
        id: string,
        requestBody?: SyncDocumentToAccountingRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/facturation/note-credits/{id}/sync/accounting-invoice',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToAccounting2({
        id,
        requestBody,
    }: {
        id: string,
        requestBody?: SyncDocumentToAccountingRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/facture-fournisseurs/{id}/sync/accounting-invoice',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToAccounting3({
        id,
        requestBody,
    }: {
        id: string,
        requestBody?: SyncDocumentToAccountingRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/factures-proforma/{id}/sync/accounting-invoice',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToAccounting4({
        id,
        requestBody,
    }: {
        id: string,
        requestBody?: SyncDocumentToAccountingRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bons-livraison/{id}/sync/accounting-invoice',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToAccounting5({
        id,
        requestBody,
    }: {
        id: string,
        requestBody?: SyncDocumentToAccountingRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bon-commande/{id}/sync/accounting-invoice',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static syncToAccounting6({
        id,
        requestBody,
    }: {
        id: string,
        requestBody?: SyncDocumentToAccountingRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bons-achat/{id}/sync/accounting-invoice',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaCashier({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordCashierPaymentRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/facturation/bon-receptions/{id}/payments/cashier',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaCashier1({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordCashierPaymentRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/facturation/note-credits/{id}/payments/cashier',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaCashier2({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordCashierPaymentRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/facture-fournisseurs/{id}/payments/cashier',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaCashier3({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordCashierPaymentRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/factures-proforma/{id}/payments/cashier',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaCashier4({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordCashierPaymentRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bons-livraison/{id}/payments/cashier',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaCashier5({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordCashierPaymentRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bon-commande/{id}/payments/cashier',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaCashier6({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordCashierPaymentRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bons-achat/{id}/payments/cashier',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaBank({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordBankSettlementRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/facturation/bon-receptions/{id}/payments/bank',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaBank1({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordBankSettlementRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/facturation/note-credits/{id}/payments/bank',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaBank2({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordBankSettlementRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/facture-fournisseurs/{id}/payments/bank',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaBank3({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordBankSettlementRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/factures-proforma/{id}/payments/bank',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaBank4({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordBankSettlementRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bons-livraison/{id}/payments/bank',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaBank5({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordBankSettlementRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bon-commande/{id}/payments/bank',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentView OK
     * @throws ApiError
     */
    public static payViaBank6({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: RecordBankSettlementRequest,
    }): CancelablePromise<PaymentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bons-achat/{id}/payments/bank',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static list(): CancelablePromise<Array<CommercialDocumentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/facturation/bon-receptions',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static create({
        requestBody,
    }: {
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/facturation/bon-receptions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static list1(): CancelablePromise<Array<CommercialDocumentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/facturation/note-credits',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static create1({
        requestBody,
    }: {
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/facturation/note-credits',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static list2(): CancelablePromise<Array<CommercialDocumentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/facture-fournisseurs',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static create2({
        requestBody,
    }: {
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/facture-fournisseurs',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static list3(): CancelablePromise<Array<CommercialDocumentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/factures-proforma',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static create3({
        requestBody,
    }: {
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/factures-proforma',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static list4(): CancelablePromise<Array<CommercialDocumentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/bons-livraison',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static create4({
        requestBody,
    }: {
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bons-livraison',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static list5(): CancelablePromise<Array<CommercialDocumentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/bon-commande',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static create5({
        requestBody,
    }: {
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bon-commande',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static list6(): CancelablePromise<Array<CommercialDocumentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/bons-achat',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static create6({
        requestBody,
    }: {
        requestBody: CreateCommercialDocumentRequest,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bons-achat',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static performDelivery({
        id,
    }: {
        id: string,
    }): CancelablePromise<CommercialDocumentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bons-livraison/{id}/effectuer',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static listByClient({
        idClient,
    }: {
        idClient: string,
    }): CancelablePromise<Array<CommercialDocumentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/factures-proforma/client/{idClient}',
            path: {
                'idClient': idClient,
            },
        });
    }
    /**
     * @returns CommercialDocumentView OK
     * @throws ApiError
     */
    public static listByClient1({
        idClient,
    }: {
        idClient: string,
    }): CancelablePromise<Array<CommercialDocumentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/bons-livraison/client/{idClient}',
            path: {
                'idClient': idClient,
            },
        });
    }
}

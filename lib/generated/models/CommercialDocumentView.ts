/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CommercialDocumentLineView } from './CommercialDocumentLineView';
import type { CounterpartySummaryView } from './CounterpartySummaryView';
export type CommercialDocumentView = {
    id?: string;
    type?: string;
    organizationId?: string;
    documentNumber?: string;
    status?: string;
    linkedAccountingInvoiceId?: string;
    linkedCashierBillId?: string;
    counterparty?: CounterpartySummaryView;
    currency?: string;
    lines?: Array<CommercialDocumentLineView>;
    totalQuantity?: number;
    totalAmount?: number;
    createdAt?: string;
};


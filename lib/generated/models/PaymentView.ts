/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CounterpartySummaryView } from './CounterpartySummaryView';
export type PaymentView = {
    id?: string;
    organizationId?: string;
    billingDocumentId?: string;
    invoiceId?: string;
    supplierInvoiceId?: string;
    counterparty?: CounterpartySummaryView;
    reference?: string;
    amount?: number;
    currency?: string;
    status?: string;
    linkedServiceCode?: string;
    linkedDocumentType?: string;
    linkedDocumentId?: string;
    paidAt?: string;
};


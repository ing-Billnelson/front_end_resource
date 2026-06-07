/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { InvoiceLineResponse } from './InvoiceLineResponse';
export type InvoiceResponse = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    customerThirdPartyId?: string;
    orderId?: string;
    productId?: string;
    invoiceNumber?: string;
    quantity?: number;
    unitPrice?: number;
    totalQuantity?: number;
    subtotalAmount?: number;
    totalAmount?: number;
    settledAmount?: number;
    outstandingAmount?: number;
    currency?: string;
    status?: string;
    paymentStatus?: string;
    lines?: Array<InvoiceLineResponse>;
};


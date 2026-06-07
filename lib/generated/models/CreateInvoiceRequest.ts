/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateInvoiceLineRequest } from './CreateInvoiceLineRequest';
export type CreateInvoiceRequest = {
    organizationId: string;
    customerThirdPartyId: string;
    orderId?: string;
    productId?: string;
    invoiceNumber?: string;
    quantity?: number;
    unitPrice?: number;
    lines?: Array<CreateInvoiceLineRequest>;
    currency: string;
};


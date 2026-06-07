/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdatePaymentRequest = {
    billingDocumentId?: string;
    invoiceId?: string;
    supplierInvoiceId?: string;
    counterpartyThirdPartyId?: string;
    reference: string;
    amount: number;
    currency: string;
    status?: string;
    paidAt?: string;
};


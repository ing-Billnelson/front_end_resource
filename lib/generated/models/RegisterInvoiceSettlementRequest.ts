/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type RegisterInvoiceSettlementRequest = {
    organizationId: string;
    bankAccountId: string;
    invoiceId: string;
    settlementNumber?: string;
    paymentMethod: string;
    amount: number;
};


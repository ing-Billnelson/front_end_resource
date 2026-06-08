/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BillingInvoiceLineRequest } from './BillingInvoiceLineRequest';
import type { PaymentScheduleRequest } from './PaymentScheduleRequest';
export type CreateCommercialDocumentRequest = {
    counterpartyThirdPartyId: string;
    documentNumber?: string;
    currency: string;
    lines: Array<BillingInvoiceLineRequest>;
    paymentSchedule?: Array<PaymentScheduleRequest>;
};


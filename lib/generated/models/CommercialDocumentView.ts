/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CommercialDocumentLineView } from './CommercialDocumentLineView';
import type { CounterpartySummaryView } from './CounterpartySummaryView';
import type { PaymentScheduleView } from './PaymentScheduleView';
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
    paymentSchedule?: Array<PaymentScheduleView>;
    totalQuantity?: number;
    subtotalAmount?: number;
    totalTaxAmount?: number;
    totalAmount?: number;
    scheduledAmount?: number;
    paidScheduledAmount?: number;
    remainingScheduledAmount?: number;
    createdAt?: string;
};


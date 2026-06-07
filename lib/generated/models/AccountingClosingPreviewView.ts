/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OrganizationSummaryView } from './OrganizationSummaryView';
export type AccountingClosingPreviewView = {
    organization?: OrganizationSummaryView;
    journalCount?: number;
    invoiceCount?: number;
    draftInvoiceCount?: number;
    postedInvoiceCount?: number;
    totalReceivables?: number;
    totalPayables?: number;
    ready?: boolean;
    blockingIssues?: Array<string>;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DocumentSequenceSummaryView } from './DocumentSequenceSummaryView';
import type { InvoiceSummaryView } from './InvoiceSummaryView';
import type { JournalSummaryView } from './JournalSummaryView';
import type { OpenItemSummaryView } from './OpenItemSummaryView';
import type { OrganizationSummaryView } from './OrganizationSummaryView';
import type { ThirdPartySummaryView } from './ThirdPartySummaryView';
export type AccountingReferenceDataView = {
    currentOrganization?: OrganizationSummaryView;
    accessibleOrganizations?: Array<OrganizationSummaryView>;
    journals?: Array<JournalSummaryView>;
    documentSequences?: Array<DocumentSequenceSummaryView>;
    invoices?: Array<InvoiceSummaryView>;
    openReceivables?: Array<OpenItemSummaryView>;
    openPayables?: Array<OpenItemSummaryView>;
    customers?: Array<ThirdPartySummaryView>;
    suppliers?: Array<ThirdPartySummaryView>;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EntryLineView } from './EntryLineView';
export type AccountingEntryView = {
    id?: string;
    organizationId?: string;
    journalId?: string;
    reference?: string;
    entryDate?: string;
    status?: string;
    lines?: Array<EntryLineView>;
    totalDebit?: number;
    totalCredit?: number;
    createdAt?: string;
    validatedAt?: string;
    cancelledAt?: string;
};


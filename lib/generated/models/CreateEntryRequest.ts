/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EntryLineRequest } from './EntryLineRequest';
export type CreateEntryRequest = {
    journalId: string;
    reference: string;
    entryDate: string;
    lines: Array<EntryLineRequest>;
};


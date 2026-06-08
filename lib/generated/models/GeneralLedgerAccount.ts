/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { GeneralLedgerLine } from './GeneralLedgerLine';
export type GeneralLedgerAccount = {
    accountNumber?: string;
    accountLabel?: string;
    openingBalance?: number;
    closingBalance?: number;
    totalDebit?: number;
    totalCredit?: number;
    lines?: Array<GeneralLedgerLine>;
};


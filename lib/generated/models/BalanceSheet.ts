/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ReportLineItem } from './ReportLineItem';
export type BalanceSheet = {
    startDate?: string;
    endDate?: string;
    assets?: Array<ReportLineItem>;
    liabilities?: Array<ReportLineItem>;
    totalAssets?: number;
    totalLiabilities?: number;
};


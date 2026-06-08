/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ReportLineItem } from './ReportLineItem';
export type IncomeStatement = {
    startDate?: string;
    endDate?: string;
    revenues?: Array<ReportLineItem>;
    expenses?: Array<ReportLineItem>;
    totalRevenues?: number;
    totalExpenses?: number;
    netResult?: number;
};


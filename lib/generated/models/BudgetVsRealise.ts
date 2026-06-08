/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BudgetVsRealiseLine } from './BudgetVsRealiseLine';
export type BudgetVsRealise = {
    fiscalYearId?: string;
    organizationId?: string;
    lines?: Array<BudgetVsRealiseLine>;
    totalBudgeted?: number;
    totalRealised?: number;
    totalVariance?: number;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TrialBalanceLine } from './TrialBalanceLine';
export type TrialBalance = {
    startDate?: string;
    endDate?: string;
    lines?: Array<TrialBalanceLine>;
    totalMovementDebit?: number;
    totalMovementCredit?: number;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AgedBalance } from '../models/AgedBalance';
import type { BalanceSheet } from '../models/BalanceSheet';
import type { CashFlowStatement } from '../models/CashFlowStatement';
import type { GeneralLedger } from '../models/GeneralLedger';
import type { IncomeStatement } from '../models/IncomeStatement';
import type { TrialBalance } from '../models/TrialBalance';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingReportControllerService {
    /**
     * @returns TrialBalance OK
     * @throws ApiError
     */
    public static trialBalance({
        tenantId,
        organizationId,
        from,
        to,
    }: {
        tenantId: string,
        organizationId: string,
        from: string,
        to: string,
    }): CancelablePromise<TrialBalance> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/reports/trial-balance',
            query: {
                'tenantId': tenantId,
                'organizationId': organizationId,
                'from': from,
                'to': to,
            },
        });
    }
    /**
     * @returns IncomeStatement OK
     * @throws ApiError
     */
    public static incomeStatement({
        tenantId,
        organizationId,
        from,
        to,
    }: {
        tenantId: string,
        organizationId: string,
        from: string,
        to: string,
    }): CancelablePromise<IncomeStatement> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/reports/income-statement',
            query: {
                'tenantId': tenantId,
                'organizationId': organizationId,
                'from': from,
                'to': to,
            },
        });
    }
    /**
     * @returns GeneralLedger OK
     * @throws ApiError
     */
    public static generalLedger({
        tenantId,
        organizationId,
        from,
        to,
    }: {
        tenantId: string,
        organizationId: string,
        from: string,
        to: string,
    }): CancelablePromise<GeneralLedger> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/reports/general-ledger',
            query: {
                'tenantId': tenantId,
                'organizationId': organizationId,
                'from': from,
                'to': to,
            },
        });
    }
    /**
     * @returns CashFlowStatement OK
     * @throws ApiError
     */
    public static cashFlow({
        tenantId,
        organizationId,
        from,
        to,
    }: {
        tenantId: string,
        organizationId: string,
        from: string,
        to: string,
    }): CancelablePromise<CashFlowStatement> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/reports/cash-flow',
            query: {
                'tenantId': tenantId,
                'organizationId': organizationId,
                'from': from,
                'to': to,
            },
        });
    }
    /**
     * @returns BalanceSheet OK
     * @throws ApiError
     */
    public static balanceSheet({
        tenantId,
        organizationId,
        from,
        to,
    }: {
        tenantId: string,
        organizationId: string,
        from: string,
        to: string,
    }): CancelablePromise<BalanceSheet> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/reports/balance-sheet',
            query: {
                'tenantId': tenantId,
                'organizationId': organizationId,
                'from': from,
                'to': to,
            },
        });
    }
    /**
     * @returns AgedBalance OK
     * @throws ApiError
     */
    public static agedBalance({
        tenantId,
        organizationId,
        referenceDate,
    }: {
        tenantId: string,
        organizationId: string,
        referenceDate?: string,
    }): CancelablePromise<AgedBalance> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/reports/aged-balance',
            query: {
                'tenantId': tenantId,
                'organizationId': organizationId,
                'referenceDate': referenceDate,
            },
        });
    }
}

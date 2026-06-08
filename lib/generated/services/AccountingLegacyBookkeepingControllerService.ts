/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AccountingEntryView } from '../models/AccountingEntryView';
import type { AccountingOperationView } from '../models/AccountingOperationView';
import type { AccountingSettingView } from '../models/AccountingSettingView';
import type { AccountView } from '../models/AccountView';
import type { ApiResponseListAccountingJournalResponse } from '../models/ApiResponseListAccountingJournalResponse';
import type { BankReconciliationView } from '../models/BankReconciliationView';
import type { BankStatementPostingView } from '../models/BankStatementPostingView';
import type { CashRegisterPostingView } from '../models/CashRegisterPostingView';
import type { CreateAccountRequest } from '../models/CreateAccountRequest';
import type { CreateCashRegisterPostingRequest } from '../models/CreateCashRegisterPostingRequest';
import type { CreateCurrencyRequest } from '../models/CreateCurrencyRequest';
import type { CreateDraftEntryRequest } from '../models/CreateDraftEntryRequest';
import type { CreateEntryRequest } from '../models/CreateEntryRequest';
import type { CreateExchangeRateRequest } from '../models/CreateExchangeRateRequest';
import type { CreateInvoiceAccountingRequest } from '../models/CreateInvoiceAccountingRequest';
import type { CreateInvoiceUploadRequest } from '../models/CreateInvoiceUploadRequest';
import type { CreateJournalRequest } from '../models/CreateJournalRequest';
import type { CreateOperationRequest } from '../models/CreateOperationRequest';
import type { CreatePlanAccountRequest } from '../models/CreatePlanAccountRequest';
import type { CreatePointingRequest } from '../models/CreatePointingRequest';
import type { CreateStockMovementPostingRequest } from '../models/CreateStockMovementPostingRequest';
import type { CreateTaxDefinitionRequest } from '../models/CreateTaxDefinitionRequest';
import type { Currency } from '../models/Currency';
import type { CurrencyView } from '../models/CurrencyView';
import type { DraftEntryView } from '../models/DraftEntryView';
import type { ExchangeRate } from '../models/ExchangeRate';
import type { ExchangeRateView } from '../models/ExchangeRateView';
import type { InvoiceAccountingView } from '../models/InvoiceAccountingView';
import type { InvoiceUploadView } from '../models/InvoiceUploadView';
import type { JournalAuditView } from '../models/JournalAuditView';
import type { JournalView } from '../models/JournalView';
import type { LetteringView } from '../models/LetteringView';
import type { PlanAccountView } from '../models/PlanAccountView';
import type { PointingView } from '../models/PointingView';
import type { StockMovementPostingView } from '../models/StockMovementPostingView';
import type { Tax } from '../models/Tax';
import type { TaxDefinitionView } from '../models/TaxDefinitionView';
import type { UpdateAccountRequest } from '../models/UpdateAccountRequest';
import type { UpdateEntryRequest } from '../models/UpdateEntryRequest';
import type { UpdateJournalRequest } from '../models/UpdateJournalRequest';
import type { UpsertSettingRequest } from '../models/UpsertSettingRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingLegacyBookkeepingControllerService {
    /**
     * @returns TaxDefinitionView OK
     * @throws ApiError
     */
    public static getTax({
        taxId,
    }: {
        taxId: string,
    }): CancelablePromise<TaxDefinitionView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/taxes/{taxId}',
            path: {
                'taxId': taxId,
            },
        });
    }
    /**
     * @returns TaxDefinitionView OK
     * @throws ApiError
     */
    public static updateTax({
        taxId,
        requestBody,
    }: {
        taxId: string,
        requestBody: CreateTaxDefinitionRequest,
    }): CancelablePromise<TaxDefinitionView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/taxes/{taxId}',
            path: {
                'taxId': taxId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteTax({
        taxId,
    }: {
        taxId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/taxes/{taxId}',
            path: {
                'taxId': taxId,
            },
        });
    }
    /**
     * @returns TaxDefinitionView OK
     * @throws ApiError
     */
    public static getTax1({
        taxId,
    }: {
        taxId: string,
    }): CancelablePromise<TaxDefinitionView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/taxes/{taxId}',
            path: {
                'taxId': taxId,
            },
        });
    }
    /**
     * @returns TaxDefinitionView OK
     * @throws ApiError
     */
    public static updateTax1({
        taxId,
        requestBody,
    }: {
        taxId: string,
        requestBody: CreateTaxDefinitionRequest,
    }): CancelablePromise<TaxDefinitionView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/taxes/{taxId}',
            path: {
                'taxId': taxId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteTax1({
        taxId,
    }: {
        taxId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/taxes/{taxId}',
            path: {
                'taxId': taxId,
            },
        });
    }
    /**
     * @returns AccountingSettingView OK
     * @throws ApiError
     */
    public static listSettings(): CancelablePromise<Array<AccountingSettingView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/settings',
        });
    }
    /**
     * @returns AccountingSettingView OK
     * @throws ApiError
     */
    public static updateSetting({
        requestBody,
    }: {
        requestBody: UpsertSettingRequest,
    }): CancelablePromise<AccountingSettingView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/settings',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingSettingView OK
     * @throws ApiError
     */
    public static listSettings1(): CancelablePromise<Array<AccountingSettingView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/settings',
        });
    }
    /**
     * @returns AccountingSettingView OK
     * @throws ApiError
     */
    public static updateSetting1({
        requestBody,
    }: {
        requestBody: UpsertSettingRequest,
    }): CancelablePromise<AccountingSettingView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/settings',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static getPlanAccount({
        planAccountId,
    }: {
        planAccountId: string,
    }): CancelablePromise<PlanAccountView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/plan-comptable/{planAccountId}',
            path: {
                'planAccountId': planAccountId,
            },
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static updatePlanAccount({
        planAccountId,
        requestBody,
    }: {
        planAccountId: string,
        requestBody: CreatePlanAccountRequest,
    }): CancelablePromise<PlanAccountView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/plan-comptable/{planAccountId}',
            path: {
                'planAccountId': planAccountId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deletePlanAccount({
        planAccountId,
    }: {
        planAccountId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/plan-comptable/{planAccountId}',
            path: {
                'planAccountId': planAccountId,
            },
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static getPlanAccount1({
        planAccountId,
    }: {
        planAccountId: string,
    }): CancelablePromise<PlanAccountView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/plan-comptable/{planAccountId}',
            path: {
                'planAccountId': planAccountId,
            },
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static updatePlanAccount1({
        planAccountId,
        requestBody,
    }: {
        planAccountId: string,
        requestBody: CreatePlanAccountRequest,
    }): CancelablePromise<PlanAccountView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/plan-comptable/{planAccountId}',
            path: {
                'planAccountId': planAccountId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deletePlanAccount1({
        planAccountId,
    }: {
        planAccountId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/plan-comptable/{planAccountId}',
            path: {
                'planAccountId': planAccountId,
            },
        });
    }
    /**
     * @returns AccountingOperationView OK
     * @throws ApiError
     */
    public static getOperation({
        operationId,
    }: {
        operationId: string,
    }): CancelablePromise<AccountingOperationView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/operations/{operationId}',
            path: {
                'operationId': operationId,
            },
        });
    }
    /**
     * @returns AccountingOperationView OK
     * @throws ApiError
     */
    public static updateOperation({
        operationId,
        requestBody,
    }: {
        operationId: string,
        requestBody: CreateOperationRequest,
    }): CancelablePromise<AccountingOperationView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/operations/{operationId}',
            path: {
                'operationId': operationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteOperation({
        operationId,
    }: {
        operationId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/operations/{operationId}',
            path: {
                'operationId': operationId,
            },
        });
    }
    /**
     * @returns AccountingOperationView OK
     * @throws ApiError
     */
    public static getOperation1({
        operationId,
    }: {
        operationId: string,
    }): CancelablePromise<AccountingOperationView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/operations/{operationId}',
            path: {
                'operationId': operationId,
            },
        });
    }
    /**
     * @returns AccountingOperationView OK
     * @throws ApiError
     */
    public static updateOperation1({
        operationId,
        requestBody,
    }: {
        operationId: string,
        requestBody: CreateOperationRequest,
    }): CancelablePromise<AccountingOperationView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/operations/{operationId}',
            path: {
                'operationId': operationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteOperation1({
        operationId,
    }: {
        operationId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/operations/{operationId}',
            path: {
                'operationId': operationId,
            },
        });
    }
    /**
     * @returns JournalView OK
     * @throws ApiError
     */
    public static getJournal({
        journalId,
    }: {
        journalId: string,
    }): CancelablePromise<JournalView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/journals/{journalId}',
            path: {
                'journalId': journalId,
            },
        });
    }
    /**
     * @returns JournalView OK
     * @throws ApiError
     */
    public static updateJournal({
        journalId,
        requestBody,
    }: {
        journalId: string,
        requestBody: UpdateJournalRequest,
    }): CancelablePromise<JournalView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/journals/{journalId}',
            path: {
                'journalId': journalId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteJournal({
        journalId,
    }: {
        journalId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/journals/{journalId}',
            path: {
                'journalId': journalId,
            },
        });
    }
    /**
     * @returns JournalView OK
     * @throws ApiError
     */
    public static getJournal1({
        journalId,
    }: {
        journalId: string,
    }): CancelablePromise<JournalView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/journals/{journalId}',
            path: {
                'journalId': journalId,
            },
        });
    }
    /**
     * @returns JournalView OK
     * @throws ApiError
     */
    public static updateJournal1({
        journalId,
        requestBody,
    }: {
        journalId: string,
        requestBody: UpdateJournalRequest,
    }): CancelablePromise<JournalView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/journals/{journalId}',
            path: {
                'journalId': journalId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteJournal1({
        journalId,
    }: {
        journalId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/journals/{journalId}',
            path: {
                'journalId': journalId,
            },
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static getEcriture({
        entryId,
    }: {
        entryId: string,
    }): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/ecritures/{entryId}',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static updateEcriture({
        entryId,
        requestBody,
    }: {
        entryId: string,
        requestBody: UpdateEntryRequest,
    }): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/ecritures/{entryId}',
            path: {
                'entryId': entryId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteEcriture({
        entryId,
    }: {
        entryId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/ecritures/{entryId}',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static getEcriture1({
        entryId,
    }: {
        entryId: string,
    }): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/ecritures/{entryId}',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static updateEcriture1({
        entryId,
        requestBody,
    }: {
        entryId: string,
        requestBody: UpdateEntryRequest,
    }): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/ecritures/{entryId}',
            path: {
                'entryId': entryId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteEcriture1({
        entryId,
    }: {
        entryId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/ecritures/{entryId}',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @returns CurrencyView OK
     * @throws ApiError
     */
    public static getCurrency({
        currencyId,
    }: {
        currencyId: string,
    }): CancelablePromise<CurrencyView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/currencies/{currencyId}',
            path: {
                'currencyId': currencyId,
            },
        });
    }
    /**
     * @returns CurrencyView OK
     * @throws ApiError
     */
    public static updateCurrency({
        currencyId,
        requestBody,
    }: {
        currencyId: string,
        requestBody: CreateCurrencyRequest,
    }): CancelablePromise<CurrencyView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/currencies/{currencyId}',
            path: {
                'currencyId': currencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCurrency({
        currencyId,
    }: {
        currencyId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/currencies/{currencyId}',
            path: {
                'currencyId': currencyId,
            },
        });
    }
    /**
     * @returns CurrencyView OK
     * @throws ApiError
     */
    public static getCurrency1({
        currencyId,
    }: {
        currencyId: string,
    }): CancelablePromise<CurrencyView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/currencies/{currencyId}',
            path: {
                'currencyId': currencyId,
            },
        });
    }
    /**
     * @returns CurrencyView OK
     * @throws ApiError
     */
    public static updateCurrency1({
        currencyId,
        requestBody,
    }: {
        currencyId: string,
        requestBody: CreateCurrencyRequest,
    }): CancelablePromise<CurrencyView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/currencies/{currencyId}',
            path: {
                'currencyId': currencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCurrency1({
        currencyId,
    }: {
        currencyId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/currencies/{currencyId}',
            path: {
                'currencyId': currencyId,
            },
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static getCompte({
        accountId,
    }: {
        accountId: string,
    }): CancelablePromise<AccountView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/comptes/{accountId}',
            path: {
                'accountId': accountId,
            },
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static updateCompte({
        accountId,
        requestBody,
    }: {
        accountId: string,
        requestBody: UpdateAccountRequest,
    }): CancelablePromise<AccountView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting-service/comptes/{accountId}',
            path: {
                'accountId': accountId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCompte({
        accountId,
    }: {
        accountId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/comptes/{accountId}',
            path: {
                'accountId': accountId,
            },
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static getCompte1({
        accountId,
    }: {
        accountId: string,
    }): CancelablePromise<AccountView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/comptes/{accountId}',
            path: {
                'accountId': accountId,
            },
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static updateCompte1({
        accountId,
        requestBody,
    }: {
        accountId: string,
        requestBody: UpdateAccountRequest,
    }): CancelablePromise<AccountView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/accounting/comptes/{accountId}',
            path: {
                'accountId': accountId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCompte1({
        accountId,
    }: {
        accountId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/comptes/{accountId}',
            path: {
                'accountId': accountId,
            },
        });
    }
    /**
     * @returns TaxDefinitionView OK
     * @throws ApiError
     */
    public static listTaxes(): CancelablePromise<Array<TaxDefinitionView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/taxes',
        });
    }
    /**
     * @returns TaxDefinitionView OK
     * @throws ApiError
     */
    public static createTax({
        requestBody,
    }: {
        requestBody: CreateTaxDefinitionRequest,
    }): CancelablePromise<TaxDefinitionView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/taxes',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static listTaxes1({
        onlyActive = false,
    }: {
        onlyActive?: boolean,
    }): CancelablePromise<(Array<Tax> | Array<TaxDefinitionView>)> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/taxes',
            query: {
                'onlyActive': onlyActive,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static createTax1({
        requestBody,
    }: {
        requestBody: CreateTaxDefinitionRequest,
    }): CancelablePromise<(Tax | TaxDefinitionView)> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/taxes',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PointingView OK
     * @throws ApiError
     */
    public static importPointing({
        requestBody,
    }: {
        requestBody: CreatePointingRequest,
    }): CancelablePromise<PointingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/pointage/import',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PointingView OK
     * @throws ApiError
     */
    public static importPointing1({
        requestBody,
    }: {
        requestBody: CreatePointingRequest,
    }): CancelablePromise<PointingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/pointage/import',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static importPlanAccounts({
        requestBody,
    }: {
        requestBody: Array<CreatePlanAccountRequest>,
    }): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/plan-comptable/import',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static importPlanAccounts1({
        requestBody,
    }: {
        requestBody: Array<CreatePlanAccountRequest>,
    }): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/plan-comptable/import',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static initOhadaPlan(): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/plan-comptable/admin/init-ohada',
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static initOhadaPlan1(): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/plan-comptable/admin/init-ohada',
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static listPlanAccounts(): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/plan-comptable',
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static createPlanAccount({
        requestBody,
    }: {
        requestBody: CreatePlanAccountRequest,
    }): CancelablePromise<PlanAccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/plan-comptable',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static listPlanAccounts1(): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/plan-comptable',
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static createPlanAccount1({
        requestBody,
    }: {
        requestBody: CreatePlanAccountRequest,
    }): CancelablePromise<PlanAccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/plan-comptable',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns JournalView OK
     * @throws ApiError
     */
    public static listJournals(): CancelablePromise<Array<JournalView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/journals',
        });
    }
    /**
     * @returns JournalView OK
     * @throws ApiError
     */
    public static createJournal({
        requestBody,
    }: {
        requestBody: CreateJournalRequest,
    }): CancelablePromise<JournalView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/journals',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static listJournals1({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<(ApiResponseListAccountingJournalResponse | Array<JournalView>)> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/journals',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns JournalView OK
     * @throws ApiError
     */
    public static createJournal1({
        requestBody,
    }: {
        requestBody: CreateJournalRequest,
    }): CancelablePromise<JournalView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/journals',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns InvoiceUploadView OK
     * @throws ApiError
     */
    public static uploadInvoice({
        requestBody,
    }: {
        requestBody: CreateInvoiceUploadRequest,
    }): CancelablePromise<InvoiceUploadView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/invoices/upload',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns InvoiceUploadView OK
     * @throws ApiError
     */
    public static uploadInvoice1({
        requestBody,
    }: {
        requestBody: CreateInvoiceUploadRequest,
    }): CancelablePromise<InvoiceUploadView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/invoices/upload',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns InvoiceAccountingView OK
     * @throws ApiError
     */
    public static createSaleInvoiceAccounting({
        requestBody,
    }: {
        requestBody: CreateInvoiceAccountingRequest,
    }): CancelablePromise<InvoiceAccountingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/invoices/sale',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns InvoiceAccountingView OK
     * @throws ApiError
     */
    public static createSaleInvoiceAccounting1({
        requestBody,
    }: {
        requestBody: CreateInvoiceAccountingRequest,
    }): CancelablePromise<InvoiceAccountingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/invoices/sale',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns InvoiceAccountingView OK
     * @throws ApiError
     */
    public static createPurchaseInvoiceAccounting({
        requestBody,
    }: {
        requestBody: CreateInvoiceAccountingRequest,
    }): CancelablePromise<InvoiceAccountingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/invoices/purchase',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns InvoiceAccountingView OK
     * @throws ApiError
     */
    public static createPurchaseInvoiceAccounting1({
        requestBody,
    }: {
        requestBody: CreateInvoiceAccountingRequest,
    }): CancelablePromise<InvoiceAccountingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/invoices/purchase',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ExchangeRateView OK
     * @throws ApiError
     */
    public static listExchangeRates(): CancelablePromise<Array<ExchangeRateView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/exchange-rates',
        });
    }
    /**
     * @returns ExchangeRateView OK
     * @throws ApiError
     */
    public static createExchangeRate({
        requestBody,
    }: {
        requestBody: CreateExchangeRateRequest,
    }): CancelablePromise<ExchangeRateView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/exchange-rates',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static listExchangeRates1(): CancelablePromise<(Array<ExchangeRate> | Array<ExchangeRateView>)> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/exchange-rates',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static createExchangeRate1({
        requestBody,
    }: {
        requestBody: CreateExchangeRateRequest,
    }): CancelablePromise<(ExchangeRate | ExchangeRateView)> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/exchange-rates',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static validateEcriture({
        entryId,
    }: {
        entryId: string,
    }): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/ecritures/{entryId}/validate',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static validateEcriture1({
        entryId,
    }: {
        entryId: string,
    }): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/ecritures/{entryId}/validate',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static generateEcriture({
        requestBody,
    }: {
        requestBody: CreateOperationRequest,
    }): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/ecritures/generate',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static generateEcriture1({
        requestBody,
    }: {
        requestBody: CreateOperationRequest,
    }): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/ecritures/generate',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static listEcritures(): CancelablePromise<Array<AccountingEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/ecritures',
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static createEcriture({
        requestBody,
    }: {
        requestBody: CreateEntryRequest,
    }): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/ecritures',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static listEcritures1(): CancelablePromise<Array<AccountingEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/ecritures',
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static createEcriture1({
        requestBody,
    }: {
        requestBody: CreateEntryRequest,
    }): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/ecritures',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CurrencyView OK
     * @throws ApiError
     */
    public static listCurrencies(): CancelablePromise<Array<CurrencyView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/currencies',
        });
    }
    /**
     * @returns CurrencyView OK
     * @throws ApiError
     */
    public static createCurrency({
        requestBody,
    }: {
        requestBody: CreateCurrencyRequest,
    }): CancelablePromise<CurrencyView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/currencies',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static listCurrencies1({
        onlyActive = false,
    }: {
        onlyActive?: boolean,
    }): CancelablePromise<(Array<Currency> | Array<CurrencyView>)> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/currencies',
            query: {
                'onlyActive': onlyActive,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static createCurrency1({
        requestBody,
    }: {
        requestBody: CreateCurrencyRequest,
    }): CancelablePromise<(Currency | CurrencyView)> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/currencies',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static listComptes(): CancelablePromise<Array<AccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/comptes',
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static createCompte({
        requestBody,
    }: {
        requestBody: CreateAccountRequest,
    }): CancelablePromise<AccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/comptes',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static listComptes1(): CancelablePromise<Array<AccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/comptes',
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static createCompte1({
        requestBody,
    }: {
        requestBody: CreateAccountRequest,
    }): CancelablePromise<AccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/comptes',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns BankReconciliationView OK
     * @throws ApiError
     */
    public static reconcileBankStatement({
        statementId,
        detailId,
    }: {
        statementId: string,
        detailId: string,
    }): CancelablePromise<BankReconciliationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/bank-statements/{statementId}/reconcile/{detailId}',
            path: {
                'statementId': statementId,
                'detailId': detailId,
            },
        });
    }
    /**
     * @returns BankReconciliationView OK
     * @throws ApiError
     */
    public static reconcileBankStatement1({
        statementId,
        detailId,
    }: {
        statementId: string,
        detailId: string,
    }): CancelablePromise<BankReconciliationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting/bank-statements/{statementId}/reconcile/{detailId}',
            path: {
                'statementId': statementId,
                'detailId': detailId,
            },
        });
    }
    /**
     * @returns CashRegisterPostingView OK
     * @throws ApiError
     */
    public static createCashMovement({
        requestBody,
    }: {
        requestBody: CreateCashRegisterPostingRequest,
    }): CancelablePromise<CashRegisterPostingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/accounting/cash-movements',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns StockMovementPostingView OK
     * @throws ApiError
     */
    public static createStockMovement({
        requestBody,
    }: {
        requestBody: CreateStockMovementPostingRequest,
    }): CancelablePromise<StockMovementPostingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/comptable/stock/mouvement',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static uploadReleveCsv({
        compteBancaire,
        formData,
    }: {
        compteBancaire: string,
        formData: {
            file: Blob;
        },
    }): CancelablePromise<BankStatementPostingView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/comptable/releve/upload',
            query: {
                'compteBancaire': compteBancaire,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static importReleve({
        releveId,
    }: {
        releveId: string,
    }): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/comptable/releve/import/{releveId}',
            path: {
                'releveId': releveId,
            },
        });
    }
    /**
     * @returns LetteringView OK
     * @throws ApiError
     */
    public static autoLettering(): CancelablePromise<LetteringView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/comptable/lettrage/auto',
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static validateBrouillard1({
        draftEntryId,
    }: {
        draftEntryId: string,
    }): CancelablePromise<AccountingEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/brouillards/{draftEntryId}/validate',
            path: {
                'draftEntryId': draftEntryId,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static rejectBrouillard1({
        draftEntryId,
    }: {
        draftEntryId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/brouillards/{draftEntryId}/reject',
            path: {
                'draftEntryId': draftEntryId,
            },
        });
    }
    /**
     * @returns DraftEntryView OK
     * @throws ApiError
     */
    public static uploadBrouillard1({
        requestBody,
    }: {
        requestBody: CreateDraftEntryRequest,
    }): CancelablePromise<DraftEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/brouillards/upload',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingSettingView OK
     * @throws ApiError
     */
    public static getSetting({
        type,
    }: {
        type: string,
    }): CancelablePromise<AccountingSettingView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/settings/{type}',
            path: {
                'type': type,
            },
        });
    }
    /**
     * @returns AccountingSettingView OK
     * @throws ApiError
     */
    public static getSetting1({
        type,
    }: {
        type: string,
    }): CancelablePromise<AccountingSettingView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/settings/{type}',
            path: {
                'type': type,
            },
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static listPlanAccountsByPrefix({
        prefix,
    }: {
        prefix: string,
    }): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/plan-comptable/prefix/{prefix}',
            path: {
                'prefix': prefix,
            },
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static listPlanAccountsByPrefix1({
        prefix,
    }: {
        prefix: string,
    }): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/plan-comptable/prefix/{prefix}',
            path: {
                'prefix': prefix,
            },
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static listPlanAccountsByClass({
        classe,
    }: {
        classe: string,
    }): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/plan-comptable/classe/{classe}',
            path: {
                'classe': classe,
            },
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static listPlanAccountsByClass1({
        classe,
    }: {
        classe: string,
    }): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/plan-comptable/classe/{classe}',
            path: {
                'classe': classe,
            },
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static listActivePlanAccounts(): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/plan-comptable/actifs',
        });
    }
    /**
     * @returns PlanAccountView OK
     * @throws ApiError
     */
    public static listActivePlanAccounts1(): CancelablePromise<Array<PlanAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/plan-comptable/actifs',
        });
    }
    /**
     * @returns AccountingOperationView OK
     * @throws ApiError
     */
    public static searchOperations({
        query,
    }: {
        query: string,
    }): CancelablePromise<Array<AccountingOperationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/operations/search',
            query: {
                'query': query,
            },
        });
    }
    /**
     * @returns AccountingOperationView OK
     * @throws ApiError
     */
    public static searchOperations1({
        query,
    }: {
        query: string,
    }): CancelablePromise<Array<AccountingOperationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/operations/search',
            query: {
                'query': query,
            },
        });
    }
    /**
     * @returns AccountingOperationView OK
     * @throws ApiError
     */
    public static listOperationsByAccountNumber({
        accountNo,
    }: {
        accountNo: string,
    }): CancelablePromise<Array<AccountingOperationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/operations/by-no-compte',
            query: {
                'accountNo': accountNo,
            },
        });
    }
    /**
     * @returns AccountingOperationView OK
     * @throws ApiError
     */
    public static listOperationsByAccountNumber1({
        accountNo,
    }: {
        accountNo: string,
    }): CancelablePromise<Array<AccountingOperationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/operations/by-no-compte',
            query: {
                'accountNo': accountNo,
            },
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static listJournalAccounts({
        journalId,
    }: {
        journalId: string,
    }): CancelablePromise<Array<AccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/journals/{journalId}/comptes',
            path: {
                'journalId': journalId,
            },
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static listJournalAccounts1({
        journalId,
    }: {
        journalId: string,
    }): CancelablePromise<Array<AccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/journals/{journalId}/comptes',
            path: {
                'journalId': journalId,
            },
        });
    }
    /**
     * @returns JournalView OK
     * @throws ApiError
     */
    public static listActiveJournals(): CancelablePromise<Array<JournalView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/journals/active',
        });
    }
    /**
     * @returns JournalView OK
     * @throws ApiError
     */
    public static listActiveJournals1(): CancelablePromise<Array<JournalView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/journals/active',
        });
    }
    /**
     * @returns ExchangeRateView OK
     * @throws ApiError
     */
    public static latestExchangeRate(): CancelablePromise<ExchangeRateView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/exchange-rates/latest',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static latestExchangeRate1({
        sourceId,
        targetId,
        date,
    }: {
        sourceId: string,
        targetId: string,
        date?: string,
    }): CancelablePromise<(ExchangeRate | ExchangeRateView)> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/exchange-rates/latest',
            query: {
                'sourceId': sourceId,
                'targetId': targetId,
                'date': date,
            },
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static searchEcritures({
        query,
        journalId,
    }: {
        query?: string,
        journalId?: string,
    }): CancelablePromise<Array<AccountingEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/ecritures/search',
            query: {
                'query': query,
                'journalId': journalId,
            },
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static searchEcritures1({
        query,
        journalId,
    }: {
        query?: string,
        journalId?: string,
    }): CancelablePromise<Array<AccountingEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/ecritures/search',
            query: {
                'query': query,
                'journalId': journalId,
            },
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static listNonValidatedEcritures(): CancelablePromise<Array<AccountingEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/ecritures/non-validated',
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static listNonValidatedEcritures1(): CancelablePromise<Array<AccountingEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/ecritures/non-validated',
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static listComptesByType({
        accountType,
    }: {
        accountType: string,
    }): CancelablePromise<Array<AccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/comptes/type/{accountType}',
            path: {
                'accountType': accountType,
            },
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static listComptesByType1({
        accountType,
    }: {
        accountType: string,
    }): CancelablePromise<Array<AccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/comptes/type/{accountType}',
            path: {
                'accountType': accountType,
            },
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static searchComptes({
        query,
    }: {
        query: string,
    }): CancelablePromise<Array<AccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/comptes/search',
            query: {
                'query': query,
            },
        });
    }
    /**
     * @returns AccountView OK
     * @throws ApiError
     */
    public static searchComptes1({
        query,
    }: {
        query: string,
    }): CancelablePromise<Array<AccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/comptes/search',
            query: {
                'query': query,
            },
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static bankStatementCandidates({
        statementId,
    }: {
        statementId: string,
    }): CancelablePromise<Array<AccountingEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/bank-statements/{statementId}/candidates',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @returns AccountingEntryView OK
     * @throws ApiError
     */
    public static bankStatementCandidates1({
        statementId,
    }: {
        statementId: string,
    }): CancelablePromise<Array<AccountingEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/bank-statements/{statementId}/candidates',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAuditsByUser({
        userId,
    }: {
        userId: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/audit/user/{userId}',
            path: {
                'userId': userId,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAuditsByUser1({
        userId,
    }: {
        userId: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/audit/user/{userId}',
            path: {
                'userId': userId,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static searchAudits({
        query,
    }: {
        query: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/audit/search',
            query: {
                'query': query,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static searchAudits1({
        query,
    }: {
        query: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/audit/search',
            query: {
                'query': query,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAuditsByPeriod({
        periodId,
    }: {
        periodId: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/audit/period/{periodId}',
            path: {
                'periodId': periodId,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAuditsByPeriod1({
        periodId,
    }: {
        periodId: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/audit/period/{periodId}',
            path: {
                'periodId': periodId,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAuditsByOrganization({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/audit/organization/{organizationId}',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAuditsByOrganization1({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/audit/organization/{organizationId}',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAuditsByEntry({
        entryId,
    }: {
        entryId: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/audit/entry/{entryId}',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAuditsByEntry1({
        entryId,
    }: {
        entryId: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/audit/entry/{entryId}',
            path: {
                'entryId': entryId,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAuditsByAction({
        action,
    }: {
        action: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/audit/action/{action}',
            path: {
                'action': action,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAuditsByAction1({
        action,
    }: {
        action: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/audit/action/{action}',
            path: {
                'action': action,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAudits({
        action,
        entryId,
        query,
    }: {
        action?: string,
        entryId?: string,
        query?: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/audit',
            query: {
                'action': action,
                'entryId': entryId,
                'query': query,
            },
        });
    }
    /**
     * @returns JournalAuditView OK
     * @throws ApiError
     */
    public static listAudits1({
        action,
        entryId,
        query,
    }: {
        action?: string,
        entryId?: string,
        query?: string,
    }): CancelablePromise<Array<JournalAuditView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/audit',
            query: {
                'action': action,
                'entryId': entryId,
                'query': query,
            },
        });
    }
    /**
     * @returns StockMovementPostingView OK
     * @throws ApiError
     */
    public static listStockMovements(): CancelablePromise<Array<StockMovementPostingView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/comptable/stock/mouvements',
        });
    }
    /**
     * @returns StockMovementPostingView OK
     * @throws ApiError
     */
    public static stockImpact({
        movementId,
    }: {
        movementId: string,
    }): CancelablePromise<StockMovementPostingView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/comptable/stock/impact-comptable/{movementId}',
            path: {
                'movementId': movementId,
            },
        });
    }
    /**
     * @returns BankStatementPostingView OK
     * @throws ApiError
     */
    public static listReleves(): CancelablePromise<Array<BankStatementPostingView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/comptable/releve/list',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static letteringStatus(): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/comptable/lettrage/status',
        });
    }
    /**
     * @returns DraftEntryView OK
     * @throws ApiError
     */
    public static listBrouillards1(): CancelablePromise<Array<DraftEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/brouillards',
        });
    }
    /**
     * @returns DraftEntryView OK
     * @throws ApiError
     */
    public static getBrouillard1({
        draftEntryId,
    }: {
        draftEntryId: string,
    }): CancelablePromise<DraftEntryView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/brouillards/{draftEntryId}',
            path: {
                'draftEntryId': draftEntryId,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteBrouillard1({
        draftEntryId,
    }: {
        draftEntryId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/brouillards/{draftEntryId}',
            path: {
                'draftEntryId': draftEntryId,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteExchangeRate({
        exchangeRateId,
    }: {
        exchangeRateId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting-service/exchange-rates/{exchangeRateId}',
            path: {
                'exchangeRateId': exchangeRateId,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteExchangeRate1({
        exchangeRateId,
    }: {
        exchangeRateId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/accounting/exchange-rates/{exchangeRateId}',
            path: {
                'exchangeRateId': exchangeRateId,
            },
        });
    }
}

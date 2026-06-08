/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AccountingDashboardView } from '../models/AccountingDashboardView';
import type { AccountingPeriodView } from '../models/AccountingPeriodView';
import type { AttachmentView } from '../models/AttachmentView';
import type { ClosingRunView } from '../models/ClosingRunView';
import type { CompleteSynchronizationJobRequest } from '../models/CompleteSynchronizationJobRequest';
import type { CreateAttachmentRequest } from '../models/CreateAttachmentRequest';
import type { CreateFiscalYearRequest } from '../models/CreateFiscalYearRequest';
import type { CreateFixedAssetRequest } from '../models/CreateFixedAssetRequest';
import type { CreateNotificationRequest } from '../models/CreateNotificationRequest';
import type { CreatePeriodRequest } from '../models/CreatePeriodRequest';
import type { CreateTaxDeclarationRequest } from '../models/CreateTaxDeclarationRequest';
import type { DepreciateFixedAssetRequest } from '../models/DepreciateFixedAssetRequest';
import type { FiscalYearView } from '../models/FiscalYearView';
import type { FixedAssetView } from '../models/FixedAssetView';
import type { GenerateReportExportRequest } from '../models/GenerateReportExportRequest';
import type { NotificationView } from '../models/NotificationView';
import type { ReportExportView } from '../models/ReportExportView';
import type { StartClosingRunRequest } from '../models/StartClosingRunRequest';
import type { StartSynchronizationJobRequest } from '../models/StartSynchronizationJobRequest';
import type { SynchronizationJobView } from '../models/SynchronizationJobView';
import type { TaxDeclarationView } from '../models/TaxDeclarationView';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingOperationsControllerService {
    /**
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static listTaxDeclarations(): CancelablePromise<Array<TaxDeclarationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/tax-declarations',
        });
    }
    /**
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static createTaxDeclaration({
        requestBody,
    }: {
        requestBody: CreateTaxDeclarationRequest,
    }): CancelablePromise<TaxDeclarationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/tax-declarations',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns TaxDeclarationView OK
     * @throws ApiError
     */
    public static submitTaxDeclaration({
        declarationId,
    }: {
        declarationId: string,
    }): CancelablePromise<TaxDeclarationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/tax-declarations/{declarationId}/submit',
            path: {
                'declarationId': declarationId,
            },
        });
    }
    /**
     * @returns SynchronizationJobView OK
     * @throws ApiError
     */
    public static listSynchronizationJobs(): CancelablePromise<Array<SynchronizationJobView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/synchronization-jobs',
        });
    }
    /**
     * @returns SynchronizationJobView OK
     * @throws ApiError
     */
    public static startSynchronizationJob({
        requestBody,
    }: {
        requestBody: StartSynchronizationJobRequest,
    }): CancelablePromise<SynchronizationJobView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/synchronization-jobs',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns SynchronizationJobView OK
     * @throws ApiError
     */
    public static completeSynchronizationJob({
        jobId,
        requestBody,
    }: {
        jobId: string,
        requestBody: CompleteSynchronizationJobRequest,
    }): CancelablePromise<SynchronizationJobView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/synchronization-jobs/{jobId}/complete',
            path: {
                'jobId': jobId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ReportExportView OK
     * @throws ApiError
     */
    public static listReportExports(): CancelablePromise<Array<ReportExportView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/report-exports',
        });
    }
    /**
     * @returns ReportExportView OK
     * @throws ApiError
     */
    public static generateReport({
        requestBody,
    }: {
        requestBody: GenerateReportExportRequest,
    }): CancelablePromise<ReportExportView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/report-exports',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static listPeriods1(): CancelablePromise<Array<AccountingPeriodView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/periods',
        });
    }
    /**
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static createPeriod1({
        requestBody,
    }: {
        requestBody: CreatePeriodRequest,
    }): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/periods',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingPeriodView OK
     * @throws ApiError
     */
    public static closePeriod1({
        periodId,
    }: {
        periodId: string,
    }): CancelablePromise<AccountingPeriodView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/periods/{periodId}/close',
            path: {
                'periodId': periodId,
            },
        });
    }
    /**
     * @returns NotificationView OK
     * @throws ApiError
     */
    public static listNotifications(): CancelablePromise<Array<NotificationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/notifications',
        });
    }
    /**
     * @returns NotificationView OK
     * @throws ApiError
     */
    public static createNotification({
        requestBody,
    }: {
        requestBody: CreateNotificationRequest,
    }): CancelablePromise<NotificationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/notifications',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns NotificationView OK
     * @throws ApiError
     */
    public static acknowledgeNotification({
        notificationId,
    }: {
        notificationId: string,
    }): CancelablePromise<NotificationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/notifications/{notificationId}/acknowledge',
            path: {
                'notificationId': notificationId,
            },
        });
    }
    /**
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static listFixedAssets(): CancelablePromise<Array<FixedAssetView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/fixed-assets',
        });
    }
    /**
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static createFixedAsset({
        requestBody,
    }: {
        requestBody: CreateFixedAssetRequest,
    }): CancelablePromise<FixedAssetView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/fixed-assets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns FixedAssetView OK
     * @throws ApiError
     */
    public static depreciateFixedAsset({
        fixedAssetId,
        requestBody,
    }: {
        fixedAssetId: string,
        requestBody: DepreciateFixedAssetRequest,
    }): CancelablePromise<FixedAssetView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/fixed-assets/{fixedAssetId}/depreciate',
            path: {
                'fixedAssetId': fixedAssetId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static listFiscalYears1(): CancelablePromise<Array<FiscalYearView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/fiscal-years',
        });
    }
    /**
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static createFiscalYear1({
        requestBody,
    }: {
        requestBody: CreateFiscalYearRequest,
    }): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/fiscal-years',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns FiscalYearView OK
     * @throws ApiError
     */
    public static closeFiscalYear1({
        fiscalYearId,
    }: {
        fiscalYearId: string,
    }): CancelablePromise<FiscalYearView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/fiscal-years/{fiscalYearId}/close',
            path: {
                'fiscalYearId': fiscalYearId,
            },
        });
    }
    /**
     * @returns ClosingRunView OK
     * @throws ApiError
     */
    public static listClosingRuns(): CancelablePromise<Array<ClosingRunView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/closing-runs',
        });
    }
    /**
     * @returns ClosingRunView OK
     * @throws ApiError
     */
    public static startClosingRun({
        requestBody,
    }: {
        requestBody: StartClosingRunRequest,
    }): CancelablePromise<ClosingRunView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/closing-runs',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ClosingRunView OK
     * @throws ApiError
     */
    public static completeClosingRun({
        runId,
    }: {
        runId: string,
    }): CancelablePromise<ClosingRunView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/closing-runs/{runId}/complete',
            path: {
                'runId': runId,
            },
        });
    }
    /**
     * @returns AttachmentView OK
     * @throws ApiError
     */
    public static listAttachments(): CancelablePromise<Array<AttachmentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/attachments',
        });
    }
    /**
     * @returns AttachmentView OK
     * @throws ApiError
     */
    public static createAttachment({
        requestBody,
    }: {
        requestBody: CreateAttachmentRequest,
    }): CancelablePromise<AttachmentView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounting-service/attachments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns AccountingDashboardView OK
     * @throws ApiError
     */
    public static dashboard2(): CancelablePromise<AccountingDashboardView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/dashboard',
        });
    }
}

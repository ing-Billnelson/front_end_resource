/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AssignCashRegisterRequest } from '../models/AssignCashRegisterRequest';
import type { BillView } from '../models/BillView';
import type { CashAuditEntryView } from '../models/CashAuditEntryView';
import type { CashDashboardView } from '../models/CashDashboardView';
import type { CashDocumentView } from '../models/CashDocumentView';
import type { CashierProfileView } from '../models/CashierProfileView';
import type { CashierSessionView } from '../models/CashierSessionView';
import type { CashMovementView } from '../models/CashMovementView';
import type { CashNotificationView } from '../models/CashNotificationView';
import type { CashReconciliationView } from '../models/CashReconciliationView';
import type { CashRegisterView } from '../models/CashRegisterView';
import type { CashReportView } from '../models/CashReportView';
import type { CloseSessionRequest } from '../models/CloseSessionRequest';
import type { CreateAuditEntryRequest } from '../models/CreateAuditEntryRequest';
import type { CreateBillRequest } from '../models/CreateBillRequest';
import type { CreateCashierProfileRequest } from '../models/CreateCashierProfileRequest';
import type { CreateCashRegisterRequest } from '../models/CreateCashRegisterRequest';
import type { CreateFundRequest } from '../models/CreateFundRequest';
import type { CreateMovementRequest } from '../models/CreateMovementRequest';
import type { CreateNotificationRequest } from '../models/CreateNotificationRequest';
import type { CreateSessionRequest } from '../models/CreateSessionRequest';
import type { DenominationView } from '../models/DenominationView';
import type { FulfillFundRequestRequest } from '../models/FulfillFundRequestRequest';
import type { FundRequestView } from '../models/FundRequestView';
import type { JustifyReconciliationRequest } from '../models/JustifyReconciliationRequest';
import type { NotifyUnauthorizedRequest } from '../models/NotifyUnauthorizedRequest';
import type { P2PTransferRequest } from '../models/P2PTransferRequest';
import type { PayBillRequest } from '../models/PayBillRequest';
import type { ReviewReconciliationRequest } from '../models/ReviewReconciliationRequest';
import type { TransferRequest } from '../models/TransferRequest';
import type { UpdateCashierProfileRequest } from '../models/UpdateCashierProfileRequest';
import type { UpdateCashRegisterRequest } from '../models/UpdateCashRegisterRequest';
import type { UpdateMyProfileRequest } from '../models/UpdateMyProfileRequest';
import type { WalletAccountView } from '../models/WalletAccountView';
import type { WithdrawRequest } from '../models/WithdrawRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CashierOperationsControllerService {
    /**
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static updateCashier({
        cashierId,
        requestBody,
    }: {
        cashierId: string,
        requestBody: UpdateCashierProfileRequest,
    }): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/cashiers/{cashierId}',
            path: {
                'cashierId': cashierId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCashier({
        cashierId,
    }: {
        cashierId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/cashiers/{cashierId}',
            path: {
                'cashierId': cashierId,
            },
        });
    }
    /**
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static selfProfile({
        principalEmail,
    }: {
        principalEmail: string,
    }): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashiers/self-profile',
            query: {
                'principalEmail': principalEmail,
            },
        });
    }
    /**
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static updateSelfProfile({
        principalEmail,
        requestBody,
    }: {
        principalEmail: string,
        requestBody: UpdateMyProfileRequest,
    }): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/cashiers/self-profile',
            query: {
                'principalEmail': principalEmail,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashRegisterView OK
     * @throws ApiError
     */
    public static cashRegister({
        registerId,
    }: {
        registerId: string,
    }): CancelablePromise<CashRegisterView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cash-registers/{registerId}',
            path: {
                'registerId': registerId,
            },
        });
    }
    /**
     * @returns CashRegisterView OK
     * @throws ApiError
     */
    public static updateCashRegister({
        registerId,
        requestBody,
    }: {
        registerId: string,
        requestBody: UpdateCashRegisterRequest,
    }): CancelablePromise<CashRegisterView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/cash-registers/{registerId}',
            path: {
                'registerId': registerId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteCashRegister({
        registerId,
    }: {
        registerId: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/cash-registers/{registerId}',
            path: {
                'registerId': registerId,
            },
        });
    }
    /**
     * @returns BillView OK
     * @throws ApiError
     */
    public static syncLinkedBill({
        billId,
    }: {
        billId: string,
    }): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cashier/bills/{billId}/sync-linked-service',
            path: {
                'billId': billId,
            },
        });
    }
    /**
     * @returns BillView OK
     * @throws ApiError
     */
    public static syncLinkedBill1({
        billId,
    }: {
        billId: string,
    }): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bills/{billId}/sync-linked-service',
            path: {
                'billId': billId,
            },
        });
    }
    /**
     * @returns BillView OK
     * @throws ApiError
     */
    public static importAccountingInvoiceBill({
        invoiceId,
    }: {
        invoiceId: string,
    }): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cashier/bills/import/accounting-invoices/{invoiceId}',
            path: {
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @returns BillView OK
     * @throws ApiError
     */
    public static importAccountingInvoiceBill1({
        invoiceId,
    }: {
        invoiceId: string,
    }): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bills/import/accounting-invoices/{invoiceId}',
            path: {
                'invoiceId': invoiceId,
            },
        });
    }
    /**
     * @returns CashierSessionView OK
     * @throws ApiError
     */
    public static sessions(): CancelablePromise<Array<CashierSessionView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/sessions',
        });
    }
    /**
     * @returns CashierSessionView OK
     * @throws ApiError
     */
    public static createSession({
        requestBody,
    }: {
        requestBody: CreateSessionRequest,
    }): CancelablePromise<CashierSessionView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sessions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashierSessionView OK
     * @throws ApiError
     */
    public static lockSession({
        sessionId,
    }: {
        sessionId: string,
    }): CancelablePromise<CashierSessionView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sessions/{sessionId}/lock',
            path: {
                'sessionId': sessionId,
            },
        });
    }
    /**
     * @returns CashierSessionView OK
     * @throws ApiError
     */
    public static unlockSession({
        sessionId,
    }: {
        sessionId: string,
    }): CancelablePromise<CashierSessionView> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/sessions/{sessionId}/lock',
            path: {
                'sessionId': sessionId,
            },
        });
    }
    /**
     * @returns CashierSessionView OK
     * @throws ApiError
     */
    public static closeSession({
        sessionId,
        requestBody,
    }: {
        sessionId: string,
        requestBody: CloseSessionRequest,
    }): CancelablePromise<CashierSessionView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/sessions/{sessionId}/close',
            path: {
                'sessionId': sessionId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashReportView OK
     * @throws ApiError
     */
    public static zReport({
        sessionId,
    }: {
        sessionId: string,
    }): CancelablePromise<CashReportView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/reports/z/{sessionId}',
            path: {
                'sessionId': sessionId,
            },
        });
    }
    /**
     * @returns CashReportView OK
     * @throws ApiError
     */
    public static reportRegister({
        registerId,
    }: {
        registerId: string,
    }): CancelablePromise<CashReportView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/reports/register/{registerId}',
            path: {
                'registerId': registerId,
            },
        });
    }
    /**
     * @returns CashReconciliationView OK
     * @throws ApiError
     */
    public static review({
        reconciliationId,
        requestBody,
    }: {
        reconciliationId: string,
        requestBody: ReviewReconciliationRequest,
    }): CancelablePromise<CashReconciliationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/reconciliations/{reconciliationId}/review',
            path: {
                'reconciliationId': reconciliationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashReconciliationView OK
     * @throws ApiError
     */
    public static justify({
        reconciliationId,
        requestBody,
    }: {
        reconciliationId: string,
        requestBody: JustifyReconciliationRequest,
    }): CancelablePromise<CashReconciliationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/reconciliations/{reconciliationId}/justify',
            path: {
                'reconciliationId': reconciliationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashNotificationView OK
     * @throws ApiError
     */
    public static notifyUnauthorized({
        requestBody,
    }: {
        requestBody: NotifyUnauthorizedRequest,
    }): CancelablePromise<CashNotificationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/notify-unauthorized',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashNotificationView OK
     * @throws ApiError
     */
    public static testNotification({
        requestBody,
    }: {
        requestBody: CreateNotificationRequest,
    }): CancelablePromise<CashNotificationView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/notifications/test',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashMovementView OK
     * @throws ApiError
     */
    public static attachMovementAccount({
        movementId,
        accountId,
    }: {
        movementId: string,
        accountId: string,
    }): CancelablePromise<CashMovementView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/movements/{movementId}/account',
            path: {
                'movementId': movementId,
            },
            query: {
                'accountId': accountId,
            },
        });
    }
    /**
     * @returns CashMovementView OK
     * @throws ApiError
     */
    public static transferMovement({
        requestBody,
    }: {
        requestBody: CreateMovementRequest,
    }): CancelablePromise<CashMovementView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/movements/transfer',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static cashiers(): CancelablePromise<Array<CashierProfileView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashiers',
        });
    }
    /**
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static createCashier({
        requestBody,
    }: {
        requestBody: CreateCashierProfileRequest,
    }): CancelablePromise<CashierProfileView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cashiers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns FundRequestView OK
     * @throws ApiError
     */
    public static listFundRequests(): CancelablePromise<Array<FundRequestView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/fund-requests',
        });
    }
    /**
     * @returns FundRequestView OK
     * @throws ApiError
     */
    public static createFundRequest({
        requestBody,
    }: {
        requestBody: CreateFundRequest,
    }): CancelablePromise<FundRequestView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cashier/fund-requests',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns FundRequestView OK
     * @throws ApiError
     */
    public static fulfillFundRequest({
        requestId,
        requestBody,
    }: {
        requestId: string,
        requestBody: FulfillFundRequestRequest,
    }): CancelablePromise<FundRequestView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cashier/fund-requests/{requestId}/fund',
            path: {
                'requestId': requestId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashRegisterView OK
     * @throws ApiError
     */
    public static cashRegisters(): CancelablePromise<Array<CashRegisterView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cash-registers',
        });
    }
    /**
     * @returns CashRegisterView OK
     * @throws ApiError
     */
    public static createCashRegister({
        requestBody,
    }: {
        requestBody: CreateCashRegisterRequest,
    }): CancelablePromise<CashRegisterView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cash-registers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashRegisterView OK
     * @throws ApiError
     */
    public static assignCashRegister({
        registerId,
        requestBody,
    }: {
        registerId: string,
        requestBody: AssignCashRegisterRequest,
    }): CancelablePromise<CashRegisterView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cash-registers/{registerId}/assign',
            path: {
                'registerId': registerId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns BillView OK
     * @throws ApiError
     */
    public static bills(): CancelablePromise<Array<BillView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/bills',
        });
    }
    /**
     * @returns BillView OK
     * @throws ApiError
     */
    public static createBill({
        requestBody,
    }: {
        requestBody: CreateBillRequest,
    }): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bills',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns BillView OK
     * @throws ApiError
     */
    public static payBill({
        billId,
        requestBody,
    }: {
        billId: string,
        requestBody: PayBillRequest,
    }): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/bills/pay',
            query: {
                'billId': billId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashAuditEntryView OK
     * @throws ApiError
     */
    public static audit(): CancelablePromise<Array<CashAuditEntryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit',
        });
    }
    /**
     * @returns CashAuditEntryView OK
     * @throws ApiError
     */
    public static manualAudit({
        requestBody,
    }: {
        requestBody: CreateAuditEntryRequest,
    }): CancelablePromise<CashAuditEntryView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/audit',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns WalletAccountView OK
     * @throws ApiError
     */
    public static withdraw({
        requestBody,
    }: {
        requestBody: WithdrawRequest,
    }): CancelablePromise<WalletAccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounts/withdraw',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns WalletAccountView OK
     * @throws ApiError
     */
    public static transfer({
        requestBody,
    }: {
        requestBody: TransferRequest,
    }): CancelablePromise<WalletAccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounts/transfer',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns WalletAccountView OK
     * @throws ApiError
     */
    public static transferP2P({
        requestBody,
    }: {
        requestBody: P2PTransferRequest,
    }): CancelablePromise<WalletAccountView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/accounts/transfer-p2p',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns CashDashboardView OK
     * @throws ApiError
     */
    public static dashboard(): CancelablePromise<CashDashboardView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/dashboard/stats',
        });
    }
    /**
     * @returns CashDashboardView OK
     * @throws ApiError
     */
    public static dashboard1(): CancelablePromise<CashDashboardView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/dashboard/stat',
        });
    }
    /**
     * @returns CashMovementView OK
     * @throws ApiError
     */
    public static transactions(): CancelablePromise<Array<CashMovementView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/transactions',
        });
    }
    /**
     * @returns CashMovementView OK
     * @throws ApiError
     */
    public static recentTransactions(): CancelablePromise<Array<CashMovementView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/transactions/recent',
        });
    }
    /**
     * @returns CashReportView OK
     * @throws ApiError
     */
    public static xReport({
        sessionId,
    }: {
        sessionId: string,
    }): CancelablePromise<CashReportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/reports/x/{sessionId}',
            path: {
                'sessionId': sessionId,
            },
        });
    }
    /**
     * @returns CashReportView OK
     * @throws ApiError
     */
    public static reportTransactions(): CancelablePromise<CashReportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/reports/transactions',
        });
    }
    /**
     * @returns CashReportView OK
     * @throws ApiError
     */
    public static reportSession({
        sessionId,
    }: {
        sessionId: string,
    }): CancelablePromise<CashReportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/reports/session/{sessionId}',
            path: {
                'sessionId': sessionId,
            },
        });
    }
    /**
     * @returns CashReportView OK
     * @throws ApiError
     */
    public static reportAudit(): CancelablePromise<CashReportView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/reports/audit',
        });
    }
    /**
     * @returns CashNotificationView OK
     * @throws ApiError
     */
    public static notifications(): CancelablePromise<Array<CashNotificationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/notifications',
        });
    }
    /**
     * @returns DenominationView OK
     * @throws ApiError
     */
    public static denominations(): CancelablePromise<Array<DenominationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/config/denominations',
        });
    }
    /**
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static cashiersWithProfile(): CancelablePromise<Array<CashierProfileView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashiers/with-profile',
        });
    }
    /**
     * @returns CashierProfileView OK
     * @throws ApiError
     */
    public static availableCashiers(): CancelablePromise<Array<CashierProfileView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashiers/available',
        });
    }
    /**
     * @returns CashierSessionView OK
     * @throws ApiError
     */
    public static cashierSessions(): CancelablePromise<Array<CashierSessionView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/sessions',
        });
    }
    /**
     * @returns CashReconciliationView OK
     * @throws ApiError
     */
    public static cashierReconciliations(): CancelablePromise<Array<CashReconciliationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/reconciliations',
        });
    }
    /**
     * @returns CashMovementView OK
     * @throws ApiError
     */
    public static movements(): CancelablePromise<Array<CashMovementView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/movements',
        });
    }
    /**
     * @returns BillView OK
     * @throws ApiError
     */
    public static cashierBills(): CancelablePromise<Array<BillView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/bills',
        });
    }
    /**
     * @returns BillView OK
     * @throws ApiError
     */
    public static cashierBill({
        id,
    }: {
        id: string,
    }): CancelablePromise<BillView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/bills/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns WalletAccountView OK
     * @throws ApiError
     */
    public static cashierAccounts(): CancelablePromise<Array<WalletAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cashier/accounts',
        });
    }
    /**
     * @returns CashReconciliationView OK
     * @throws ApiError
     */
    public static adminReconciliations(): CancelablePromise<Array<CashReconciliationView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admin/reconciliations',
        });
    }
    /**
     * @returns CashDocumentView OK
     * @throws ApiError
     */
    public static documents(): CancelablePromise<Array<CashDocumentView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admin/documents',
        });
    }
    /**
     * @returns WalletAccountView OK
     * @throws ApiError
     */
    public static adminAccounts(): CancelablePromise<Array<WalletAccountView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admin/accounts',
        });
    }
}

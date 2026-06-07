/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AuditLogView } from '../models/AuditLogView';
import type { BankView } from '../models/BankView';
import type { BatchStatementLinesRequest } from '../models/BatchStatementLinesRequest';
import type { CreateBankRequest } from '../models/CreateBankRequest';
import type { CreateStatementLineRequest } from '../models/CreateStatementLineRequest';
import type { CreateTransactionTypeRequest } from '../models/CreateTransactionTypeRequest';
import type { StatementLineView } from '../models/StatementLineView';
import type { TransactionTypeView } from '../models/TransactionTypeView';
import type { UpdateBankRequest } from '../models/UpdateBankRequest';
import type { UpdateTransactionTypeRequest } from '../models/UpdateTransactionTypeRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LegacyBankingCatalogControllerService {
    /**
     * @returns TransactionTypeView OK
     * @throws ApiError
     */
    public static getTransactionType({
        id,
    }: {
        id: string,
    }): CancelablePromise<TransactionTypeView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/transaction-types/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns TransactionTypeView OK
     * @throws ApiError
     */
    public static updateTransactionType({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateTransactionTypeRequest,
    }): CancelablePromise<TransactionTypeView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/transaction-types/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteTransactionType({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/transaction-types/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns BankView OK
     * @throws ApiError
     */
    public static getBank({
        id,
    }: {
        id: string,
    }): CancelablePromise<BankView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banks/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns BankView OK
     * @throws ApiError
     */
    public static updateBank({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: UpdateBankRequest,
    }): CancelablePromise<BankView> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/banks/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteBank({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/banks/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns TransactionTypeView OK
     * @throws ApiError
     */
    public static listTransactionTypes(): CancelablePromise<Array<TransactionTypeView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/transaction-types',
        });
    }
    /**
     * @returns TransactionTypeView OK
     * @throws ApiError
     */
    public static createTransactionType({
        requestBody,
    }: {
        requestBody: CreateTransactionTypeRequest,
    }): CancelablePromise<TransactionTypeView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/transaction-types',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static createStatementLine({
        requestBody,
    }: {
        requestBody: CreateStatementLineRequest,
    }): CancelablePromise<StatementLineView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/statement-lines',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static resetStatementLine({
        id,
    }: {
        id: string,
    }): CancelablePromise<StatementLineView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/statement-lines/{id}/reset',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static ignoreStatementLine({
        id,
    }: {
        id: string,
    }): CancelablePromise<StatementLineView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/statement-lines/{id}/ignore',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static createBatch({
        statementId,
        requestBody,
    }: {
        statementId: string,
        requestBody: BatchStatementLinesRequest,
    }): CancelablePromise<Array<StatementLineView>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/statement-lines/statement/{statementId}/batch',
            path: {
                'statementId': statementId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns BankView OK
     * @throws ApiError
     */
    public static listBanks(): CancelablePromise<Array<BankView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banks',
        });
    }
    /**
     * @returns BankView OK
     * @throws ApiError
     */
    public static createBank({
        requestBody,
    }: {
        requestBody: CreateBankRequest,
    }): CancelablePromise<BankView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/banks',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns TransactionTypeView OK
     * @throws ApiError
     */
    public static listTransactionTypesByCategory({
        category,
    }: {
        category: string,
    }): CancelablePromise<Array<TransactionTypeView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/transaction-types/category/{category}',
            path: {
                'category': category,
            },
        });
    }
    /**
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static getStatementLine({
        id,
    }: {
        id: string,
    }): CancelablePromise<StatementLineView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/statement-lines/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteStatementLine({
        id,
    }: {
        id: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/statement-lines/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static listStatementLines({
        statementId,
    }: {
        statementId: string,
    }): CancelablePromise<Array<StatementLineView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/statement-lines/statement/{statementId}',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static listUnmatchedStatementLines({
        statementId,
    }: {
        statementId: string,
    }): CancelablePromise<Array<StatementLineView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/statement-lines/statement/{statementId}/unmatched',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @returns StatementLineView OK
     * @throws ApiError
     */
    public static listMatchedStatementLines({
        statementId,
    }: {
        statementId: string,
    }): CancelablePromise<Array<StatementLineView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/statement-lines/statement/{statementId}/matched',
            path: {
                'statementId': statementId,
            },
        });
    }
    /**
     * @returns BankView OK
     * @throws ApiError
     */
    public static getBankByCode({
        code,
    }: {
        code: string,
    }): CancelablePromise<BankView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/banks/code/{code}',
            path: {
                'code': code,
            },
        });
    }
    /**
     * @returns AuditLogView OK
     * @throws ApiError
     */
    public static listAuditLogs(): CancelablePromise<Array<AuditLogView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs',
        });
    }
    /**
     * @returns AuditLogView OK
     * @throws ApiError
     */
    public static getAuditLog({
        id,
    }: {
        id: string,
    }): CancelablePromise<AuditLogView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns AuditLogView OK
     * @throws ApiError
     */
    public static listToday(): CancelablePromise<Array<AuditLogView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs/today',
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static listModules(): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs/modules',
        });
    }
    /**
     * @returns AuditLogView OK
     * @throws ApiError
     */
    public static listByEntity({
        entityId,
    }: {
        entityId: string,
    }): CancelablePromise<Array<AuditLogView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs/entity/{entityId}',
            path: {
                'entityId': entityId,
            },
        });
    }
    /**
     * @returns number OK
     * @throws ApiError
     */
    public static countAuditLogs(): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs/count',
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static listActions(): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/audit-logs/actions',
        });
    }
}

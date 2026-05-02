/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BankAccount } from '../models/BankAccount';
import type { PageResponseSalesAgent } from '../models/PageResponseSalesAgent';
import type { SalesAgent } from '../models/SalesAgent';
import type { ThirdPartyStatistics } from '../models/ThirdPartyStatistics';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SalesAgentManagementService {
    /**
     * Get a sales agent by ID
     * @param id
     * @returns SalesAgent OK
     * @throws ApiError
     */
    public static getAgent(
        id: string,
    ): CancelablePromise<SalesAgent> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/sales-agents/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update an existing sales agent
     * @param id
     * @param requestBody
     * @returns SalesAgent OK
     * @throws ApiError
     */
    public static updateAgent(
        id: string,
        requestBody?: SalesAgent,
    ): CancelablePromise<SalesAgent> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/sales-agents/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a sales agent
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static deleteSalesAgent(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/sales-agents/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Search and list sales agents with filters and pagination
     * @param xTenantId
     * @param search Search by name, email or code
     * @param active Filter by active status
     * @param city Filter by city
     * @param businessSector Filter by business sector
     * @param agentType Filter by agent type (INTERNAL, EXTERNAL, INDEPENDENT)
     * @param page Page number (0-based)
     * @param size Page size
     * @returns PageResponseSalesAgent OK
     * @throws ApiError
     */
    public static getAllAgents(
        xTenantId: string,
        page: number = 0,
        size: number = 500,
    ): CancelablePromise<Array<SalesAgent>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/sales-agents',
            headers: { 'X-Tenant-ID': xTenantId },
            query: { page, size },
        });
    }
    /**
     * Create a new sales agent
     * @param xTenantId
     * @param requestBody Informations de l'agent commercial à enregistrer
     * @returns SalesAgent Created
     * @throws ApiError
     */
    public static createAgent(
        xTenantId: string,
        requestBody: SalesAgent,
    ): CancelablePromise<SalesAgent> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/sales-agents',
            headers: {
                'X-Tenant-ID': xTenantId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Renvoyer les identifiants portail par email
     * Génère un nouveau mot de passe et l'envoie par email au commercial.
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static resendCredentials1(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/sales-agents/{id}/resend-credentials',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get all bank accounts for a sales agent
     * @param id
     * @returns BankAccount OK
     * @throws ApiError
     */
    public static getBankAccounts1(
        id: string,
    ): CancelablePromise<Array<BankAccount>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/sales-agents/{id}/bank-accounts',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Add a new bank account to a sales agent
     * @param id
     * @param requestBody Informations du compte bancaire
     * @returns BankAccount Created
     * @throws ApiError
     */
    public static addBankAccount1(
        id: string,
        requestBody: BankAccount,
    ): CancelablePromise<BankAccount> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/sales-agents/{id}/bank-accounts',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Deactivate a sales agent
     * @param id
     * @returns SalesAgent OK
     * @throws ApiError
     */
    public static deactivateAgent(
        id: string,
    ): CancelablePromise<SalesAgent> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/sales-agents/{id}/deactivate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Define/Update bank account number for a sales agent
     * @param id
     * @param requestBody
     * @returns SalesAgent OK
     * @throws ApiError
     */
    public static defineBankAccount1(
        id: string,
        requestBody?: string,
    ): CancelablePromise<SalesAgent> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/sales-agents/{id}/bank-account',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Set a bank account as primary
     * @param id
     * @param bankAccountId
     * @returns void
     * @throws ApiError
     */
    public static setPrimaryBankAccount1(
        id: string,
        bankAccountId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/sales-agents/{id}/bank-accounts/{bankAccountId}/set-primary',
            path: {
                'id': id,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * Activate a sales agent
     * @param id
     * @returns SalesAgent OK
     * @throws ApiError
     */
    public static activateAgent(
        id: string,
    ): CancelablePromise<SalesAgent> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/sales-agents/{id}/activate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Define/Update accounting account number for a sales agent
     * @param id
     * @param requestBody
     * @returns SalesAgent OK
     * @throws ApiError
     */
    public static defineAccountingAccount1(
        id: string,
        requestBody?: string,
    ): CancelablePromise<SalesAgent> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/sales-agents/{id}/accounting-account',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get sales agents without a bank account number
     * @param xTenantId
     * @returns SalesAgent OK
     * @throws ApiError
     */
    public static getAgentsWithoutBankAccount(
        xTenantId: string,
    ): CancelablePromise<Array<SalesAgent>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/sales-agents/without-bank-account',
            headers: {
                'X-Tenant-ID': xTenantId,
            },
        });
    }
    /**
     * Get sales agents without an accounting account
     * @param xTenantId
     * @returns SalesAgent OK
     * @throws ApiError
     */
    public static getAgentsWithoutAccountingAccount(
        xTenantId: string,
    ): CancelablePromise<Array<SalesAgent>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/sales-agents/without-accounting-account',
            headers: {
                'X-Tenant-ID': xTenantId,
            },
        });
    }
    /**
     * Get sales agent statistics
     * @param xTenantId
     * @returns ThirdPartyStatistics OK
     * @throws ApiError
     */
    public static getAgentStatistics(
        xTenantId: string,
    ): CancelablePromise<ThirdPartyStatistics> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/sales-agents/statistics',
            headers: {
                'X-Tenant-ID': xTenantId,
            },
        });
    }
    /**
     * Find sales agent by bank account number
     * @param bankAccountNumber
     * @returns SalesAgent OK
     * @throws ApiError
     */
    public static findByBankAccountNumber1(
        bankAccountNumber: string,
    ): CancelablePromise<SalesAgent> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/sales-agents/by-bank-account/{bankAccountNumber}',
            path: {
                'bankAccountNumber': bankAccountNumber,
            },
        });
    }
    /**
     * Find sales agent by accounting account number
     * @param accountingAccount
     * @returns SalesAgent OK
     * @throws ApiError
     */
    public static findByAccountingAccount1(
        accountingAccount: string,
    ): CancelablePromise<SalesAgent> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/sales-agents/by-accounting-account/{accountingAccount}',
            path: {
                'accountingAccount': accountingAccount,
            },
        });
    }
    /**
     * Delete a bank account
     * @param id
     * @param bankAccountId
     * @returns void
     * @throws ApiError
     */
    public static deleteBankAccount1(
        id: string,
        bankAccountId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/sales-agents/{id}/bank-accounts/{bankAccountId}',
            path: {
                'id': id,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * Resend portal credentials to a sales agent
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static resendCredentials(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/sales-agents/{id}/resend-credentials',
            path: { 'id': id },
            mediaType: 'application/json',
            errors: { 400: 'Aucun compte portail ou email manquant pour cet agent', 404: 'Agent introuvable' },
        });
    }
    /**
     * Get sales agents without bank account
     * @returns SalesAgent[] OK
     * @throws ApiError
     */
    public static getWithoutBankAccount(): CancelablePromise<Array<SalesAgent>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/sales-agents/without-bank-account',
        });
    }
    /**
     * Get sales agents without accounting account
     * @returns SalesAgent[] OK
     * @throws ApiError
     */
    public static getWithoutAccountingAccount(): CancelablePromise<Array<SalesAgent>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/sales-agents/without-accounting-account',
        });
    }
}

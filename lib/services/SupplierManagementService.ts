/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BankAccount } from '../models/BankAccount';
import type { PageResponseSupplier } from '../models/PageResponseSupplier';
import type { Supplier } from '../models/Supplier';
import type { ThirdPartyStatistics } from '../models/ThirdPartyStatistics';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SupplierManagementService {
    /**
     * Get a supplier by ID
     * @param id
     * @returns Supplier OK
     * @throws ApiError
     */
    public static getSupplier(
        id: string,
    ): CancelablePromise<Supplier> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/suppliers/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update an existing supplier
     * @param id
     * @param requestBody
     * @returns Supplier OK
     * @throws ApiError
     */
    public static updateSupplier(
        id: string,
        requestBody?: Supplier,
    ): CancelablePromise<Supplier> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/suppliers/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a supplier
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static deleteSupplier(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/suppliers/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Search and list suppliers with filters and pagination
     * @param xTenantId
     * @param search Search by name, email or code
     * @param active Filter by active status
     * @param city Filter by city
     * @param businessSector Filter by business sector
     * @param paymentMode Filter by payment mode
     * @param page Page number (0-based)
     * @param size Page size
     * @returns PageResponseSupplier OK
     * @throws ApiError
     */
    public static getAllSuppliers(
        xTenantId: string,
        page: number = 0,
        size: number = 500,
    ): CancelablePromise<Array<Supplier>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/suppliers',
            headers: { 'X-Tenant-ID': xTenantId },
            query: { page, size },
        });
    }
    /**
     * Create a new supplier
     * @param xTenantId
     * @param requestBody Informations du fournisseur à enregistrer
     * @returns Supplier Created
     * @throws ApiError
     */
    public static createSupplier(
        xTenantId: string,
        requestBody: Supplier,
    ): CancelablePromise<Supplier> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/suppliers',
            headers: {
                'X-Tenant-ID': xTenantId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Renvoyer les identifiants portail par email
     * Génère un nouveau mot de passe et l'envoie par email au fournisseur.
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static resendCredentials(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/suppliers/{id}/resend-credentials',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get all bank accounts for a supplier
     * @param id
     * @returns BankAccount OK
     * @throws ApiError
     */
    public static getBankAccounts(
        id: string,
    ): CancelablePromise<Array<BankAccount>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/suppliers/{id}/bank-accounts',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Add a new bank account to a supplier
     * @param id
     * @param requestBody Informations du compte bancaire
     * @returns BankAccount Created
     * @throws ApiError
     */
    public static addBankAccount(
        id: string,
        requestBody: BankAccount,
    ): CancelablePromise<BankAccount> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/suppliers/{id}/bank-accounts',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Deactivate a supplier
     * @param id
     * @returns Supplier OK
     * @throws ApiError
     */
    public static deactivateSupplier(
        id: string,
    ): CancelablePromise<Supplier> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/suppliers/{id}/deactivate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Define/Update bank account number for a supplier
     * @param id
     * @param requestBody
     * @returns Supplier OK
     * @throws ApiError
     */
    public static defineBankAccount(
        id: string,
        requestBody?: string,
    ): CancelablePromise<Supplier> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/suppliers/{id}/bank-account',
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
    public static setPrimaryBankAccount(
        id: string,
        bankAccountId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/suppliers/{id}/bank-accounts/{bankAccountId}/set-primary',
            path: {
                'id': id,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * Activate a supplier
     * @param id
     * @returns Supplier OK
     * @throws ApiError
     */
    public static activateSupplier(
        id: string,
    ): CancelablePromise<Supplier> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/suppliers/{id}/activate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Define/Update accounting account number for a supplier
     * @param id
     * @param requestBody
     * @returns Supplier OK
     * @throws ApiError
     */
    public static defineAccountingAccount(
        id: string,
        requestBody?: string,
    ): CancelablePromise<Supplier> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/suppliers/{id}/accounting-account',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get suppliers without a bank account number
     * @param xTenantId
     * @returns Supplier OK
     * @throws ApiError
     */
    public static getSuppliersWithoutBankAccount(
        xTenantId: string,
    ): CancelablePromise<Array<Supplier>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/suppliers/without-bank-account',
            headers: {
                'X-Tenant-ID': xTenantId,
            },
        });
    }
    /**
     * Get suppliers without an accounting account
     * @param xTenantId
     * @returns Supplier OK
     * @throws ApiError
     */
    public static getSuppliersWithoutAccountingAccount(
        xTenantId: string,
    ): CancelablePromise<Array<Supplier>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/suppliers/without-accounting-account',
            headers: {
                'X-Tenant-ID': xTenantId,
            },
        });
    }
    /**
     * Get supplier statistics
     * @param xTenantId
     * @returns ThirdPartyStatistics OK
     * @throws ApiError
     */
    public static getSupplierStatistics(
        xTenantId: string,
    ): CancelablePromise<ThirdPartyStatistics> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/suppliers/statistics',
            headers: {
                'X-Tenant-ID': xTenantId,
            },
        });
    }
    /**
     * Find supplier by bank account number
     * @param bankAccountNumber
     * @returns Supplier OK
     * @throws ApiError
     */
    public static findByBankAccountNumber(
        bankAccountNumber: string,
    ): CancelablePromise<Supplier> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/suppliers/by-bank-account/{bankAccountNumber}',
            path: {
                'bankAccountNumber': bankAccountNumber,
            },
        });
    }
    /**
     * Find supplier by accounting account number
     * @param accountingAccount
     * @returns Supplier OK
     * @throws ApiError
     */
    public static findByAccountingAccount(
        accountingAccount: string,
    ): CancelablePromise<Supplier> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/suppliers/by-accounting-account/{accountingAccount}',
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
    public static deleteBankAccount(
        id: string,
        bankAccountId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/suppliers/{id}/bank-accounts/{bankAccountId}',
            path: {
                'id': id,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * Resend portal credentials to a supplier
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static resendCredentials(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/suppliers/{id}/resend-credentials',
            path: { 'id': id },
            mediaType: 'application/json',
            errors: { 400: 'Aucun compte portail ou email manquant pour ce fournisseur', 404: 'Fournisseur introuvable' },
        });
    }
    /**
     * Get suppliers without bank account
     * @returns Supplier[] OK
     * @throws ApiError
     */
    public static getWithoutBankAccount(): CancelablePromise<Array<Supplier>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/suppliers/without-bank-account',
        });
    }
    /**
     * Get suppliers without accounting account
     * @returns Supplier[] OK
     * @throws ApiError
     */
    public static getWithoutAccountingAccount(): CancelablePromise<Array<Supplier>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/suppliers/without-accounting-account',
        });
    }
}

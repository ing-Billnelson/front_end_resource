/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BankAccount } from '../models/BankAccount';
import type { Customer } from '../models/Customer';
import type { PageResponseCustomer } from '../models/PageResponseCustomer';
import type { ThirdPartyStatistics } from '../models/ThirdPartyStatistics';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CustomerManagementService {
    /**
     * Get a customer by ID
     * @param id
     * @returns Customer OK
     * @throws ApiError
     */
    public static getCustomer(
        id: string,
    ): CancelablePromise<Customer> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update an existing customer
     * @param id
     * @param requestBody
     * @returns Customer OK
     * @throws ApiError
     */
    public static updateCustomer(
        id: string,
        requestBody?: Customer,
    ): CancelablePromise<Customer> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/customers/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a customer
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static deleteCustomer(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/customers/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Lister les clients avec filtres et pagination
     * Sans paramètres, retourne la page 0 (50 éléments). Tous les filtres sont optionnels.
     * @param xTenantId
     * @param search Recherche sur nom, email, code
     * @param active Filtre actifs/inactifs
     * @param city Filtre par ville
     * @param businessSector Secteur : IT, COMMERCE, HEALTH…
     * @param segment Segment : PREMIUM, STANDARD, ECONOMY…
     * @param acquisitionChannel Canal acquisition : WEB, PROSPECT_CONVERSION…
     * @param page Page 0-based
     * @param size Taille de page
     * @returns PageResponseCustomer OK
     * @throws ApiError
     */
    public static getAllCustomers(
        xTenantId: string,
        page: number = 0,
        size: number = 500,
    ): CancelablePromise<Array<Customer>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers',
            headers: { 'X-Tenant-ID': xTenantId },
            query: { page, size },
        });
    }
    /**
     * Create a new customer
     * @param xTenantId
     * @param requestBody Informations du client à créer
     * @returns Customer Created
     * @throws ApiError
     */
    public static createCustomer(
        xTenantId: string,
        requestBody: Customer,
    ): CancelablePromise<Customer> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customers',
            headers: {
                'X-Tenant-ID': xTenantId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Renvoyer les identifiants portail par email
     * Génère un nouveau mot de passe et l'envoie par email au client. Échoue si le client n'a pas d'email ou n'a pas encore de compte portail.
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static resendCredentials3(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customers/{id}/resend-credentials',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get all bank accounts for a customer
     * @param id
     * @returns BankAccount OK
     * @throws ApiError
     */
    public static getBankAccounts2(
        id: string,
    ): CancelablePromise<Array<BankAccount>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers/{id}/bank-accounts',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Add a new bank account to a customer
     * @param id
     * @param requestBody Informations du compte bancaire
     * @returns BankAccount Created
     * @throws ApiError
     */
    public static addBankAccount2(
        id: string,
        requestBody: BankAccount,
    ): CancelablePromise<BankAccount> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customers/{id}/bank-accounts',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Deactivate a customer
     * @param id
     * @returns Customer OK
     * @throws ApiError
     */
    public static deactivateCustomer(
        id: string,
    ): CancelablePromise<Customer> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/customers/{id}/deactivate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Define/Update bank account number for a customer
     * @param id
     * @param requestBody
     * @returns Customer OK
     * @throws ApiError
     */
    public static defineBankAccount3(
        id: string,
        requestBody?: string,
    ): CancelablePromise<Customer> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/customers/{id}/bank-account',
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
    public static setPrimaryBankAccount2(
        id: string,
        bankAccountId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/customers/{id}/bank-accounts/{bankAccountId}/set-primary',
            path: {
                'id': id,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * Activate a customer
     * @param id
     * @returns Customer OK
     * @throws ApiError
     */
    public static activateCustomer(
        id: string,
    ): CancelablePromise<Customer> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/customers/{id}/activate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Define/Update accounting account number for a customer
     * @param id
     * @param requestBody
     * @returns Customer OK
     * @throws ApiError
     */
    public static defineAccountingAccount3(
        id: string,
        requestBody?: string,
    ): CancelablePromise<Customer> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/customers/{id}/accounting-account',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get customers without a bank account number
     * @param xTenantId
     * @returns Customer OK
     * @throws ApiError
     */
    public static getCustomersWithoutBankAccount(
        xTenantId: string,
    ): CancelablePromise<Array<Customer>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers/without-bank-account',
            headers: {
                'X-Tenant-ID': xTenantId,
            },
        });
    }
    /**
     * Get customers without an accounting account
     * @param xTenantId
     * @returns Customer OK
     * @throws ApiError
     */
    public static getCustomersWithoutAccountingAccount(
        xTenantId: string,
    ): CancelablePromise<Array<Customer>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers/without-accounting-account',
            headers: {
                'X-Tenant-ID': xTenantId,
            },
        });
    }
    /**
     * Get customer statistics
     * @param xTenantId
     * @returns ThirdPartyStatistics OK
     * @throws ApiError
     */
    public static getCustomerStatistics(
        xTenantId: string,
    ): CancelablePromise<ThirdPartyStatistics> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers/statistics',
            headers: {
                'X-Tenant-ID': xTenantId,
            },
        });
    }
    /**
     * Find customer by bank account number
     * @param bankAccountNumber
     * @returns Customer OK
     * @throws ApiError
     */
    public static findByBankAccountNumber3(
        bankAccountNumber: string,
    ): CancelablePromise<Customer> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers/by-bank-account/{bankAccountNumber}',
            path: {
                'bankAccountNumber': bankAccountNumber,
            },
        });
    }
    /**
     * Find customer by accounting account number
     * @param accountingAccount
     * @returns Customer OK
     * @throws ApiError
     */
    public static findByAccountingAccount3(
        accountingAccount: string,
    ): CancelablePromise<Customer> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers/by-accounting-account/{accountingAccount}',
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
    public static deleteBankAccount2(
        id: string,
        bankAccountId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/customers/{id}/bank-accounts/{bankAccountId}',
            path: {
                'id': id,
                'bankAccountId': bankAccountId,
            },
        });
    }
    /**
     * Resend portal credentials to a customer
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static resendCredentials(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customers/{id}/resend-credentials',
            path: { 'id': id },
            mediaType: 'application/json',
            errors: { 400: 'Aucun compte portail ou email manquant pour ce client', 404: 'Client introuvable' },
        });
    }
    /**
     * Get customers without bank account
     * @returns Customer[] OK
     * @throws ApiError
     */
    public static getWithoutBankAccount(): CancelablePromise<Array<Customer>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers/without-bank-account',
        });
    }
    /**
     * Get customers without accounting account
     * @returns Customer[] OK
     * @throws ApiError
     */
    public static getWithoutAccountingAccount(): CancelablePromise<Array<Customer>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers/without-accounting-account',
        });
    }
    /**
     * Link an employee to a customer (internal tier)
     * @param customerId
     * @param memberId
     * @param organizationId
     * @returns Customer OK
     * @throws ApiError
     */
    public static linkEmployee(
        customerId: string,
        memberId: string,
        organizationId: string,
    ): CancelablePromise<Customer> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customers/{customerId}/link-employee/{memberId}',
            path: { customerId, memberId },
            query: { organizationId },
        });
    }
    /**
     * Unlink an employee from a customer
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static unlinkEmployee(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/customers/{id}/link-employee',
            path: { 'id': id },
        });
    }
    /**
     * Find customer by linked member (employee) ID
     * @param memberId
     * @returns Customer OK
     * @throws ApiError
     */
    public static getByMember(
        memberId: string,
    ): CancelablePromise<Customer> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers/by-member/{memberId}',
            path: { memberId },
        });
    }
}

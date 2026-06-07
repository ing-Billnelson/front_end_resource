/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AnchorDocumentRequest } from '../models/AnchorDocumentRequest';
import type { ApiResponseBlockResponse } from '../models/ApiResponseBlockResponse';
import type { ApiResponseChainValidationReport } from '../models/ApiResponseChainValidationReport';
import type { ApiResponseGeneratedWalletResponse } from '../models/ApiResponseGeneratedWalletResponse';
import type { ApiResponseListBlockResponse } from '../models/ApiResponseListBlockResponse';
import type { ApiResponseListTransactionResponse } from '../models/ApiResponseListTransactionResponse';
import type { ApiResponseListWalletResponse } from '../models/ApiResponseListWalletResponse';
import type { ApiResponseSignatureResponse } from '../models/ApiResponseSignatureResponse';
import type { ApiResponseSigningPayloadResponse } from '../models/ApiResponseSigningPayloadResponse';
import type { ApiResponseTransactionResponse } from '../models/ApiResponseTransactionResponse';
import type { CreateWalletRequest } from '../models/CreateWalletRequest';
import type { MineBlockRequest } from '../models/MineBlockRequest';
import type { SignPayloadRequest } from '../models/SignPayloadRequest';
import type { TransactionRequest } from '../models/TransactionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BlockchainControllerService {
    /**
     * @returns ApiResponseListWalletResponse OK
     * @throws ApiError
     */
    public static listWallets({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListWalletResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/blockchain/wallets',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseGeneratedWalletResponse OK
     * @throws ApiError
     */
    public static createWallet({
        requestBody,
    }: {
        requestBody: CreateWalletRequest,
    }): CancelablePromise<ApiResponseGeneratedWalletResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/blockchain/wallets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListTransactionResponse OK
     * @throws ApiError
     */
    public static listTransactions({
        organizationId,
        chainCode = 'COMOPS_MAIN',
    }: {
        organizationId: string,
        chainCode?: string,
    }): CancelablePromise<ApiResponseListTransactionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/blockchain/transactions',
            query: {
                'organizationId': organizationId,
                'chainCode': chainCode,
            },
        });
    }
    /**
     * @returns ApiResponseTransactionResponse OK
     * @throws ApiError
     */
    public static submitTransaction({
        requestBody,
    }: {
        requestBody: TransactionRequest,
    }): CancelablePromise<ApiResponseTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/blockchain/transactions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseSigningPayloadResponse OK
     * @throws ApiError
     */
    public static signingPayload({
        requestBody,
    }: {
        requestBody: TransactionRequest,
    }): CancelablePromise<ApiResponseSigningPayloadResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/blockchain/transactions/signing-payload',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseBlockResponse OK
     * @throws ApiError
     */
    public static mine({
        requestBody,
    }: {
        requestBody: MineBlockRequest,
    }): CancelablePromise<ApiResponseBlockResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/blockchain/mine',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseSignatureResponse OK
     * @throws ApiError
     */
    public static signPayload({
        requestBody,
    }: {
        requestBody: SignPayloadRequest,
    }): CancelablePromise<ApiResponseSignatureResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/blockchain/crypto/sign',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseTransactionResponse OK
     * @throws ApiError
     */
    public static anchorDocument({
        requestBody,
    }: {
        requestBody: AnchorDocumentRequest,
    }): CancelablePromise<ApiResponseTransactionResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/blockchain/anchors',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseChainValidationReport OK
     * @throws ApiError
     */
    public static validate3({
        organizationId,
        chainCode = 'COMOPS_MAIN',
    }: {
        organizationId: string,
        chainCode?: string,
    }): CancelablePromise<ApiResponseChainValidationReport> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/blockchain/validate',
            query: {
                'organizationId': organizationId,
                'chainCode': chainCode,
            },
        });
    }
    /**
     * @returns ApiResponseListBlockResponse OK
     * @throws ApiError
     */
    public static listBlocks({
        organizationId,
        chainCode = 'COMOPS_MAIN',
    }: {
        organizationId: string,
        chainCode?: string,
    }): CancelablePromise<ApiResponseListBlockResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/blockchain/blocks',
            query: {
                'organizationId': organizationId,
                'chainCode': chainCode,
            },
        });
    }
    /**
     * @returns ApiResponseListTransactionResponse OK
     * @throws ApiError
     */
    public static listBlockTransactions({
        blockId,
    }: {
        blockId: string,
    }): CancelablePromise<ApiResponseListTransactionResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/blockchain/blocks/{blockId}/transactions',
            path: {
                'blockId': blockId,
            },
        });
    }
}

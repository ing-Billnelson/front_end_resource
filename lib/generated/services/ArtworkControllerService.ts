/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseArtworkCommentResponse } from '../models/ApiResponseArtworkCommentResponse';
import type { ApiResponseArtworkInvoiceLinkResponse } from '../models/ApiResponseArtworkInvoiceLinkResponse';
import type { ApiResponseArtworkLikeResponse } from '../models/ApiResponseArtworkLikeResponse';
import type { ApiResponseArtworkMediaResponse } from '../models/ApiResponseArtworkMediaResponse';
import type { ApiResponseArtworkProductLinkResponse } from '../models/ApiResponseArtworkProductLinkResponse';
import type { ApiResponseArtworkResponse } from '../models/ApiResponseArtworkResponse';
import type { ApiResponseArtworkSaleLinkResponse } from '../models/ApiResponseArtworkSaleLinkResponse';
import type { ApiResponseListArtworkCommentResponse } from '../models/ApiResponseListArtworkCommentResponse';
import type { ApiResponseListArtworkLikeResponse } from '../models/ApiResponseListArtworkLikeResponse';
import type { ApiResponseListArtworkMediaResponse } from '../models/ApiResponseListArtworkMediaResponse';
import type { ApiResponseListArtworkResponse } from '../models/ApiResponseListArtworkResponse';
import type { AttachArtworkMediaRequest } from '../models/AttachArtworkMediaRequest';
import type { CommentArtworkRequest } from '../models/CommentArtworkRequest';
import type { CommercializeArtworkRequest } from '../models/CommercializeArtworkRequest';
import type { CreateArtworkRequest } from '../models/CreateArtworkRequest';
import type { InvoiceArtworkSaleRequest } from '../models/InvoiceArtworkSaleRequest';
import type { SellArtworkRequest } from '../models/SellArtworkRequest';
import type { UpdateArtworkRequest } from '../models/UpdateArtworkRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ArtworkControllerService {
    /**
     * @returns ApiResponseListArtworkResponse OK
     * @throws ApiError
     */
    public static listArtworks({
        organizationId,
        artistProfileId,
    }: {
        organizationId?: string,
        artistProfileId?: string,
    }): CancelablePromise<ApiResponseListArtworkResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks',
            query: {
                'organizationId': organizationId,
                'artistProfileId': artistProfileId,
            },
        });
    }
    /**
     * @returns ApiResponseArtworkResponse OK
     * @throws ApiError
     */
    public static createArtwork({
        requestBody,
    }: {
        requestBody: CreateArtworkRequest,
    }): CancelablePromise<ApiResponseArtworkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseArtworkSaleLinkResponse OK
     * @throws ApiError
     */
    public static sellArtwork({
        artworkId,
        requestBody,
    }: {
        artworkId: string,
        requestBody: SellArtworkRequest,
    }): CancelablePromise<ApiResponseArtworkSaleLinkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/sell',
            path: {
                'artworkId': artworkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseArtworkSaleLinkResponse OK
     * @throws ApiError
     */
    public static confirmArtworkSale({
        artworkId,
    }: {
        artworkId: string,
    }): CancelablePromise<ApiResponseArtworkSaleLinkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/sale/confirm',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @returns ApiResponseArtworkResponse OK
     * @throws ApiError
     */
    public static publishArtwork({
        artworkId,
    }: {
        artworkId: string,
    }): CancelablePromise<ApiResponseArtworkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/publish',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @returns ApiResponseListArtworkMediaResponse OK
     * @throws ApiError
     */
    public static listArtworkMedia({
        artworkId,
    }: {
        artworkId: string,
    }): CancelablePromise<ApiResponseListArtworkMediaResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}/media',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @returns ApiResponseArtworkMediaResponse OK
     * @throws ApiError
     */
    public static attachArtworkMedia({
        artworkId,
        requestBody,
    }: {
        artworkId: string,
        requestBody: AttachArtworkMediaRequest,
    }): CancelablePromise<ApiResponseArtworkMediaResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/media',
            path: {
                'artworkId': artworkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListArtworkLikeResponse OK
     * @throws ApiError
     */
    public static listArtworkLikes({
        artworkId,
    }: {
        artworkId: string,
    }): CancelablePromise<ApiResponseListArtworkLikeResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}/likes',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @returns ApiResponseArtworkLikeResponse OK
     * @throws ApiError
     */
    public static likeArtwork({
        artworkId,
    }: {
        artworkId: string,
    }): CancelablePromise<ApiResponseArtworkLikeResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/likes',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @returns ApiResponseArtworkInvoiceLinkResponse OK
     * @throws ApiError
     */
    public static invoiceArtworkSale({
        artworkId,
        requestBody,
    }: {
        artworkId: string,
        requestBody: InvoiceArtworkSaleRequest,
    }): CancelablePromise<ApiResponseArtworkInvoiceLinkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/invoice',
            path: {
                'artworkId': artworkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseArtworkInvoiceLinkResponse OK
     * @throws ApiError
     */
    public static postArtworkInvoice({
        artworkId,
    }: {
        artworkId: string,
    }): CancelablePromise<ApiResponseArtworkInvoiceLinkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/invoice/post',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @returns ApiResponseArtworkProductLinkResponse OK
     * @throws ApiError
     */
    public static commercializeArtwork({
        artworkId,
        requestBody,
    }: {
        artworkId: string,
        requestBody: CommercializeArtworkRequest,
    }): CancelablePromise<ApiResponseArtworkProductLinkResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/commercialize',
            path: {
                'artworkId': artworkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListArtworkCommentResponse OK
     * @throws ApiError
     */
    public static listArtworkComments({
        artworkId,
    }: {
        artworkId: string,
    }): CancelablePromise<ApiResponseListArtworkCommentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}/comments',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @returns ApiResponseArtworkCommentResponse OK
     * @throws ApiError
     */
    public static commentArtwork({
        artworkId,
        requestBody,
    }: {
        artworkId: string,
        requestBody: CommentArtworkRequest,
    }): CancelablePromise<ApiResponseArtworkCommentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/artworks/{artworkId}/comments',
            path: {
                'artworkId': artworkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseArtworkResponse OK
     * @throws ApiError
     */
    public static getArtwork({
        artworkId,
    }: {
        artworkId: string,
    }): CancelablePromise<ApiResponseArtworkResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @returns ApiResponseArtworkResponse OK
     * @throws ApiError
     */
    public static updateArtwork({
        artworkId,
        requestBody,
    }: {
        artworkId: string,
        requestBody: UpdateArtworkRequest,
    }): CancelablePromise<ApiResponseArtworkResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/yowpainter/artworks/{artworkId}',
            path: {
                'artworkId': artworkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseArtworkSaleLinkResponse OK
     * @throws ApiError
     */
    public static getArtworkSaleLink({
        artworkId,
    }: {
        artworkId: string,
    }): CancelablePromise<ApiResponseArtworkSaleLinkResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}/sale-link',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @returns ApiResponseArtworkProductLinkResponse OK
     * @throws ApiError
     */
    public static getArtworkProductLink({
        artworkId,
    }: {
        artworkId: string,
    }): CancelablePromise<ApiResponseArtworkProductLinkResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}/product-link',
            path: {
                'artworkId': artworkId,
            },
        });
    }
    /**
     * @returns ApiResponseArtworkInvoiceLinkResponse OK
     * @throws ApiError
     */
    public static getArtworkInvoiceLink({
        artworkId,
    }: {
        artworkId: string,
    }): CancelablePromise<ApiResponseArtworkInvoiceLinkResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/artworks/{artworkId}/invoice-link',
            path: {
                'artworkId': artworkId,
            },
        });
    }
}

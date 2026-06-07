/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAddressResponse } from '../models/ApiResponseAddressResponse';
import type { ApiResponseContactResponse } from '../models/ApiResponseContactResponse';
import type { ApiResponseListAddressResponse } from '../models/ApiResponseListAddressResponse';
import type { ApiResponseListContactResponse } from '../models/ApiResponseListContactResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { NestedAddressRequest } from '../models/NestedAddressRequest';
import type { NestedContactRequest } from '../models/NestedContactRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ActorAddressBookControllerService {
    /**
     * @returns ApiResponseListContactResponse OK
     * @throws ApiError
     */
    public static listContacts3({
        actorId,
    }: {
        actorId: string,
    }): CancelablePromise<ApiResponseListContactResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/actors/{actorId}/contacts',
            path: {
                'actorId': actorId,
            },
        });
    }
    /**
     * @returns ApiResponseContactResponse OK
     * @throws ApiError
     */
    public static createContact3({
        actorId,
        requestBody,
    }: {
        actorId: string,
        requestBody: NestedContactRequest,
    }): CancelablePromise<ApiResponseContactResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/actors/{actorId}/contacts',
            path: {
                'actorId': actorId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAddressResponse OK
     * @throws ApiError
     */
    public static listAddresses3({
        actorId,
    }: {
        actorId: string,
    }): CancelablePromise<ApiResponseListAddressResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/actors/{actorId}/addresses',
            path: {
                'actorId': actorId,
            },
        });
    }
    /**
     * @returns ApiResponseAddressResponse OK
     * @throws ApiError
     */
    public static createAddress3({
        actorId,
        requestBody,
    }: {
        actorId: string,
        requestBody: NestedAddressRequest,
    }): CancelablePromise<ApiResponseAddressResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/actors/{actorId}/addresses',
            path: {
                'actorId': actorId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteContact3({
        actorId,
        contactId,
    }: {
        actorId: string,
        contactId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/actors/{actorId}/contacts/{contactId}',
            path: {
                'actorId': actorId,
                'contactId': contactId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteAddress3({
        actorId,
        addressId,
    }: {
        actorId: string,
        addressId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/actors/{actorId}/addresses/{addressId}',
            path: {
                'actorId': actorId,
                'addressId': addressId,
            },
        });
    }
}

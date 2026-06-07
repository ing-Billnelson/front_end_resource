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
export class OrganizationAddressBookControllerService {
    /**
     * @returns ApiResponseListContactResponse OK
     * @throws ApiError
     */
    public static listOrganizationContacts({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListContactResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/contacts',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseContactResponse OK
     * @throws ApiError
     */
    public static createOrganizationContact({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: NestedContactRequest,
    }): CancelablePromise<ApiResponseContactResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/contacts',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAddressResponse OK
     * @throws ApiError
     */
    public static listOrganizationAddresses({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListAddressResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/addresses',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseAddressResponse OK
     * @throws ApiError
     */
    public static createOrganizationAddress({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: NestedAddressRequest,
    }): CancelablePromise<ApiResponseAddressResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/addresses',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListContactResponse OK
     * @throws ApiError
     */
    public static listAgencyContacts({
        agencyId,
    }: {
        agencyId: string,
    }): CancelablePromise<ApiResponseListContactResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/agencies/{agencyId}/contacts',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseContactResponse OK
     * @throws ApiError
     */
    public static createAgencyContact({
        agencyId,
        requestBody,
    }: {
        agencyId: string,
        requestBody: NestedContactRequest,
    }): CancelablePromise<ApiResponseContactResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/agencies/{agencyId}/contacts',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAddressResponse OK
     * @throws ApiError
     */
    public static listAgencyAddresses({
        agencyId,
    }: {
        agencyId: string,
    }): CancelablePromise<ApiResponseListAddressResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/agencies/{agencyId}/addresses',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseAddressResponse OK
     * @throws ApiError
     */
    public static createAgencyAddress({
        agencyId,
        requestBody,
    }: {
        agencyId: string,
        requestBody: NestedAddressRequest,
    }): CancelablePromise<ApiResponseAddressResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/agencies/{agencyId}/addresses',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteOrganizationContact({
        organizationId,
        contactId,
    }: {
        organizationId: string,
        contactId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/organizations/{organizationId}/contacts/{contactId}',
            path: {
                'organizationId': organizationId,
                'contactId': contactId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteOrganizationAddress({
        organizationId,
        addressId,
    }: {
        organizationId: string,
        addressId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/organizations/{organizationId}/addresses/{addressId}',
            path: {
                'organizationId': organizationId,
                'addressId': addressId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteAgencyContact({
        agencyId,
        contactId,
    }: {
        agencyId: string,
        contactId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/agencies/{agencyId}/contacts/{contactId}',
            path: {
                'agencyId': agencyId,
                'contactId': contactId,
            },
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteAgencyAddress({
        agencyId,
        addressId,
    }: {
        agencyId: string,
        addressId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/agencies/{agencyId}/addresses/{addressId}',
            path: {
                'agencyId': agencyId,
                'addressId': addressId,
            },
        });
    }
}

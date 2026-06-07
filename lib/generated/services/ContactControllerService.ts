/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseContactResponse } from '../models/ApiResponseContactResponse';
import type { ApiResponseListContactResponse } from '../models/ApiResponseListContactResponse';
import type { ApiResponseVoid } from '../models/ApiResponseVoid';
import type { CreateContactRequest } from '../models/CreateContactRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ContactControllerService {
    /**
     * @returns ApiResponseListContactResponse OK
     * @throws ApiError
     */
    public static listContacts2({
        xTenantId,
        contactableType,
        contactableId,
    }: {
        xTenantId: string,
        contactableType: 'ACTOR' | 'ORGANIZATION' | 'AGENCY' | 'THIRD_PARTY' | 'RESOURCE',
        contactableId: string,
    }): CancelablePromise<ApiResponseListContactResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/contacts',
            headers: {
                'X-Tenant-Id': xTenantId,
            },
            query: {
                'contactableType': contactableType,
                'contactableId': contactableId,
            },
        });
    }
    /**
     * @returns ApiResponseContactResponse OK
     * @throws ApiError
     */
    public static createContact2({
        xTenantId,
        requestBody,
    }: {
        xTenantId: string,
        requestBody: CreateContactRequest,
    }): CancelablePromise<ApiResponseContactResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/contacts',
            headers: {
                'X-Tenant-Id': xTenantId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseVoid OK
     * @throws ApiError
     */
    public static deleteContact2({
        xTenantId,
        contactId,
    }: {
        xTenantId: string,
        contactId: string,
    }): CancelablePromise<ApiResponseVoid> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/contacts/{contactId}',
            path: {
                'contactId': contactId,
            },
            headers: {
                'X-Tenant-Id': xTenantId,
            },
        });
    }
}

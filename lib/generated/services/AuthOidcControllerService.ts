/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AuthOidcControllerService {
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static userInfo({
        authorization,
    }: {
        authorization?: string,
    }): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/oauth2/userinfo',
            headers: {
                'Authorization': authorization,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static userInfo1({
        authorization,
    }: {
        authorization?: string,
    }): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/oauth2/userinfo',
            headers: {
                'Authorization': authorization,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static token({
        authorization,
    }: {
        authorization?: string,
    }): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/oauth2/token',
            headers: {
                'Authorization': authorization,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static introspect({
        authorization,
    }: {
        authorization?: string,
    }): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/oauth2/introspect',
            headers: {
                'Authorization': authorization,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static openIdConfiguration(): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/.well-known/openid-configuration',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static authorizationServerMetadata(): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/.well-known/oauth-authorization-server',
        });
    }
}

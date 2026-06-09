/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiRequestOptions } from './ApiRequestOptions';
import { getStoredToken, getStoredTenantId, getStoredOrganizationId } from '@/lib/stores/auth.store';

type Resolver<T> = (options: ApiRequestOptions) => Promise<T>;
type Headers = Record<string, string>;

export type OpenAPIConfig = {
    BASE: string;
    VERSION: string;
    WITH_CREDENTIALS: boolean;
    CREDENTIALS: 'include' | 'omit' | 'same-origin';
    TOKEN?: string | Resolver<string> | undefined;
    USERNAME?: string | Resolver<string> | undefined;
    PASSWORD?: string | Resolver<string> | undefined;
    HEADERS?: Headers | Resolver<Headers> | undefined;
    ENCODE_PATH?: ((path: string) => string) | undefined;
};

export const OpenAPI: OpenAPIConfig = {
    BASE: 'http://localhost:8080',
    VERSION: '1',
    WITH_CREDENTIALS: false,
    CREDENTIALS: 'include',
    TOKEN: async (_options: ApiRequestOptions) => getStoredToken() ?? '',
    USERNAME: undefined,
    PASSWORD: undefined,
    // X-Tenant-Id  = UUID du tenant retourné au sign-up (≠ organizationId)
    // X-Organization-Id = UUID de l'organisation active (HRM, employees, services)
    HEADERS: async (_options: ApiRequestOptions): Promise<Headers> => {
        const headers: Headers = {
            'X-Client-Id': process.env.NEXT_PUBLIC_AUTH_CLIENT_ID || 'dev-platform-backend',
            'X-Api-Key': process.env.NEXT_PUBLIC_AUTH_CLIENT_KEY || 'dev-api-key',
        };
        const tenantId = getStoredTenantId();
        if (tenantId) headers['X-Tenant-Id'] = tenantId;
        const organizationId = getStoredOrganizationId();
        if (organizationId) headers['X-Organization-Id'] = organizationId;
        return headers;
    },
    ENCODE_PATH: undefined,
};

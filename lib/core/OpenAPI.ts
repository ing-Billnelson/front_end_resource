/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiRequestOptions } from './ApiRequestOptions';
import { getStoredToken, getStoredOrganizationId } from '@/lib/stores/auth.store';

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
    // Inject X-Tenant-ID on every request so no service has to pass it manually
    HEADERS: async (_options: ApiRequestOptions): Promise<Headers> => {
        const tenantId = getStoredOrganizationId()
        return tenantId ? { 'X-Tenant-ID': tenantId } : {}
    },
    ENCODE_PATH: undefined,
};

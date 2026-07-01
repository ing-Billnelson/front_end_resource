/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiRequestOptions } from './ApiRequestOptions';
import { useAuthStore } from '@/lib/stores/auth.store';
import { BFF_PROXY_BASE } from '@/lib/bff/proxy-path';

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
    BASE: process.env.NEXT_PUBLIC_API_BASE_URL || BFF_PROXY_BASE,
    VERSION: '1',
    WITH_CREDENTIALS: false,
    CREDENTIALS: 'include',
    TOKEN: async (_options: ApiRequestOptions) => useAuthStore.getState().token ?? '',
    USERNAME: undefined,
    PASSWORD: undefined,
    HEADERS: async (_options: ApiRequestOptions): Promise<Headers> => {
        const headers: Headers = {};
        const { tenantId, organizationId } = useAuthStore.getState();
        if (tenantId) headers['X-Tenant-Id'] = tenantId;
        if (organizationId) headers['X-Organization-Id'] = organizationId;
        return headers;
    },
    ENCODE_PATH: undefined,
};

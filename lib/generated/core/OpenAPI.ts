/* base config — hand-maintained (auth token + tenant header injection) */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiRequestOptions } from './ApiRequestOptions';
import { prepareOpenApiAuth } from '@/lib/auth/ensure-session';
import { getAuthToken, getStoredTenantId, getStoredOrganizationId, useAuthStore } from '@/lib/stores/auth.store';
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

/**
 * All generated service calls go through the Next.js BFF proxy (same origin).
 * The proxy forwards to KSM and injects X-Client-Id / X-Api-Key server-side.
 */
export const OpenAPI: OpenAPIConfig = {
    BASE: (process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || BFF_PROXY_BASE),
    VERSION: '1',
    WITH_CREDENTIALS: false,
    CREDENTIALS: 'include',
    TOKEN: async (_options: ApiRequestOptions) => {
        await prepareOpenApiAuth();
        return getAuthToken() ?? '';
    },
    USERNAME: undefined,
    PASSWORD: undefined,
    HEADERS: async (_options: ApiRequestOptions): Promise<Headers> => {
        await prepareOpenApiAuth();
        const headers: Headers = {};
        const tenantId = useAuthStore.getState().tenantId ?? getStoredTenantId();
        if (tenantId) headers['X-Tenant-Id'] = tenantId;
        const organizationId = useAuthStore.getState().organizationId ?? getStoredOrganizationId();
        if (organizationId) headers['X-Organization-Id'] = organizationId;
        return headers;
    },
    ENCODE_PATH: undefined,
};

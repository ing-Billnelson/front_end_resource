/* base config — hand-maintained (auth token + tenant header injection) */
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

/**
 * Base URL of the KSM Kernel Layer backend (single modular monolith on :8080).
 * Override with NEXT_PUBLIC_API_BASE_URL.
 */
export const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, '') || 'http://localhost:8080';

export const OpenAPI: OpenAPIConfig = {
    BASE: API_BASE_URL,
    VERSION: '1',
    WITH_CREDENTIALS: false,
    CREDENTIALS: 'include',
    TOKEN: async (_options: ApiRequestOptions) => getStoredToken() ?? '',
    USERNAME: undefined,
    PASSWORD: undefined,
    // Inject the tenant header on every request so no service has to pass it manually.
    // The backend TenantWebFilter reads "X-Tenant-Id" (case-insensitive).
    HEADERS: async (_options: ApiRequestOptions): Promise<Headers> => {
        const tenantId = getStoredOrganizationId();
        return tenantId ? { 'X-Tenant-Id': tenantId } : {};
    },
    ENCODE_PATH: undefined,
};

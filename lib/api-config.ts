/**
 * API routing constants — no imports from services (avoids circular deps with lib/api).
 */
export { BFF_PROXY_BASE, proxyAssetUrl } from '@/lib/bff/proxy-path';

export const API_BASE_URL = '';
export const API_PREFIX = '/api/proxy';

/** Legacy aliases — all point to the BFF proxy. */
export const ACCOUNTING_API_URL = API_PREFIX;
export const FACTURATION_API_URL = API_PREFIX;
export const BANKING_API_URL = API_PREFIX;

/** Client credentials are injected server-side by the BFF proxy. */
export const AUTH_CLIENT_ID = '';
export const AUTH_CLIENT_KEY = '';

export const clientAuthHeaders = (): Record<string, string> => ({});

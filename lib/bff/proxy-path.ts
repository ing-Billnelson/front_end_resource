/**
 * Client-safe BFF path helpers (no server secrets).
 *
 * Generated OpenAPI paths include `/api/...` but the catch-all proxy expects
 * `/api/proxy/{resource}` → KSM `/api/{resource}`.
 */

export const BFF_PROXY_BASE = '/api/proxy';

/** Strip leading `/api` when the client BASE is the BFF proxy prefix. */
export function stripApiPrefixForProxy(path: string, base: string): string {
    if (base !== BFF_PROXY_BASE && !base.endsWith(BFF_PROXY_BASE)) return path;
    if (path.startsWith('/api/')) return path.slice(4);
    if (path === '/api') return '';
    return path;
}

const UUID_RE =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Build a same-origin URL for assets/API paths served through the BFF proxy.
 * Examples:
 *   `/api/files/abc`        → `/api/proxy/files/abc`
 *   `/api/proxy/files/abc`  → `/api/proxy/files/abc` (idempotent)
 *   `550e8400-e29b-...`     → `/api/proxy/files/550e8400-e29b-...`
 */
export function proxyAssetUrl(pathOrUrl: string, prefix = BFF_PROXY_BASE): string {
    if (!pathOrUrl) return pathOrUrl;
    if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) return pathOrUrl;
    // Already routed through the BFF — do not double-prefix
    if (pathOrUrl === prefix || pathOrUrl.startsWith(`${prefix}/`)) return pathOrUrl;
    if (UUID_RE.test(pathOrUrl.trim())) return `${prefix}/files/${pathOrUrl.trim()}`;
    if (pathOrUrl.startsWith('/api/')) return `${prefix}${pathOrUrl.slice(4)}`;
    if (pathOrUrl.startsWith('/')) return `${prefix}${pathOrUrl}`;
    return pathOrUrl;
}

/**
 * BFF — Server-only HTTP client for KSM Kernel Layer.
 *
 * This module runs **exclusively** on the Next.js server (API Route Handlers).
 * It encapsulates all communication with the backend Java monolith, injecting
 * the application-level credentials (`X-Client-Id`, `X-Api-Key`) that must
 * never be exposed to the browser.
 *
 * The browser calls `/api/proxy/...` → this module forwards to `KSM_BACKEND_URL/api/...`.
 */

// ─── Server-only environment variables (NO `NEXT_PUBLIC_` prefix) ───────────
export const KSM_BACKEND_URL =
  (process.env.KSM_BACKEND_URL ?? 'http://localhost:8080').replace(/\/+$/, '');

export const KSM_CLIENT_ID =
  process.env.KSM_CLIENT_ID ?? 'dev-platform-backend';

export const KSM_CLIENT_KEY =
  process.env.KSM_CLIENT_KEY ?? 'dev-api-key';

/** Default proxy timeout in milliseconds (30 seconds). */
const DEFAULT_TIMEOUT_MS = 30_000;

/**
 * Headers from the incoming browser request that should be forwarded
 * to the backend as-is. Everything else is stripped for security.
 */
const FORWARDED_HEADERS = [
  'authorization',
  'x-tenant-id',
  'x-organization-id',
  'content-type',
  'accept',
  'accept-language',
] as const;

/**
 * Proxies an incoming Next.js API request to the KSM Kernel Layer backend.
 *
 * - Copies the HTTP method, body, and allowed headers from the incoming request.
 * - Injects `X-Client-Id` and `X-Api-Key` (server-only secrets).
 * - Forwards query parameters.
 * - Streams the backend response back to the caller without buffering.
 *
 * @param request  The incoming `Request` from the Next.js route handler.
 * @param backendPath  The path segments after `/api/proxy/`, already joined (e.g. `auth/sign-up`).
 * @returns A `Response` that the route handler can return directly.
 */
export async function proxyToBackend(
  request: Request,
  backendPath: string,
): Promise<Response> {
  // ── Build the backend URL ─────────────────────────────────────────────────
  const url = new URL(request.url);
  const queryString = url.search; // includes the leading '?'
  const backendUrl = `${KSM_BACKEND_URL}/api/${backendPath}${queryString}`;

  // ── Build forwarded headers ───────────────────────────────────────────────
  const headers = new Headers();

  // Always inject application credentials
  headers.set('X-Client-Id', KSM_CLIENT_ID);
  headers.set('X-Api-Key', KSM_CLIENT_KEY);

  // Forward allowed headers from the browser request
  for (const key of FORWARDED_HEADERS) {
    const value = request.headers.get(key);
    if (value) {
      headers.set(key, value);
    }
  }

  // Inject tenant/org from JWT when the client did not send context headers
  if (!headers.get('x-tenant-id') || !headers.get('x-organization-id')) {
    const { decodeJwtContextClaims, bearerTokenFromAuthHeader } = await import('@/lib/bff/jwt-claims');
    const claims = decodeJwtContextClaims(
      bearerTokenFromAuthHeader(request.headers.get('authorization')),
    );
    if (!headers.get('x-tenant-id') && claims.tenantId) {
      headers.set('X-Tenant-Id', claims.tenantId);
    }
    if (!headers.get('x-organization-id') && claims.organizationId) {
      headers.set('X-Organization-Id', claims.organizationId);
    }
  }

  // ── Build fetch options ───────────────────────────────────────────────────
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

  const fetchOptions: RequestInit = {
    method: request.method,
    headers,
    signal: controller.signal,
    // @ts-expect-error — Next.js extends RequestInit with `duplex` for streaming bodies
    duplex: 'half',
  };

  // Forward the body for methods that support it
  if (!['GET', 'HEAD'].includes(request.method)) {
    fetchOptions.body = request.body;
  }

  // ── Execute the proxy request ─────────────────────────────────────────────
  try {
    const backendResponse = await fetch(backendUrl, fetchOptions);

    // Build response headers (strip hop-by-hop headers)
    const responseHeaders = new Headers();
    backendResponse.headers.forEach((value, key) => {
      const lower = key.toLowerCase();
      // Skip hop-by-hop and server-internal headers
      if (
        lower === 'transfer-encoding' ||
        lower === 'connection' ||
        lower === 'keep-alive' ||
        lower === 'www-authenticate'
      ) {
        return;
      }
      responseHeaders.set(key, value);
    });

    return new Response(backendResponse.body, {
      status: backendResponse.status,
      statusText: backendResponse.statusText,
      headers: responseHeaders,
    });
  } catch (error: unknown) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'La requête vers le backend a expiré (timeout).',
          errorCode: 'PROXY_TIMEOUT',
        }),
        { status: 504, headers: { 'Content-Type': 'application/json' } },
      );
    }

    // Network error (backend down, DNS failure, etc.)
    console.error('[BFF Proxy] Backend unreachable:', error);
    return new Response(
      JSON.stringify({
        success: false,
        message: 'Le backend est indisponible. Vérifiez que le serveur KSM est démarré.',
        errorCode: 'PROXY_BACKEND_UNREACHABLE',
      }),
      { status: 502, headers: { 'Content-Type': 'application/json' } },
    );
  } finally {
    clearTimeout(timeoutId);
  }
}

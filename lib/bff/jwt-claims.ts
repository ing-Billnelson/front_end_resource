/**
 * Decode JWT payload claims without signature verification.
 * Used by the BFF proxy to inject X-Tenant-Id / X-Organization-Id when the
 * browser omits them (session store not yet hydrated, etc.).
 */
export type JwtContextClaims = {
  tenantId?: string
  organizationId?: string
}

export function decodeJwtContextClaims(token: string | null | undefined): JwtContextClaims {
  if (!token) return {}
  try {
    const parts = token.split(".")
    if (parts.length < 2) return {}
    const payload = JSON.parse(
      Buffer.from(parts[1].replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8"),
    ) as Record<string, unknown>

    const tenantId =
      (payload.tid as string | undefined) ??
      (payload.tenantId as string | undefined) ??
      (payload.tenant_id as string | undefined) ??
      (payload.ctx as string | undefined) ??
      (payload.contextId as string | undefined)

    const organizationId =
      (payload.oid as string | undefined) ??
      (payload.organizationId as string | undefined) ??
      (payload.org_id as string | undefined)

    return {
      tenantId: tenantId || undefined,
      organizationId: organizationId || undefined,
    }
  } catch {
    return {}
  }
}

export function bearerTokenFromAuthHeader(authHeader: string | null): string | null {
  if (!authHeader?.startsWith("Bearer ")) return null
  const token = authHeader.slice(7).trim()
  return token || null
}

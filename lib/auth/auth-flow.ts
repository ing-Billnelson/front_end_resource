/**
 * Auth flow helpers aligned with KSM Kernel Layer (discover → select, MFA, sign-up org code, password reset).
 */
import { API_PREFIX, clientAuthHeaders } from '@/lib/api-config';
import { unwrap } from '@/lib/api-envelope';
import type { AuthUser } from '@/lib/stores/auth.store';
import { decodeJwtPayload, useAuthStore } from '@/lib/stores/auth.store';

export type PasswordResetContextOption = {
  contextId: string;
  tenantId?: string;
  userId?: string;
  email?: string;
  username?: string;
  label: string;
};

export type ForgotPasswordResult = {
  principal: string;
  matchingAccountCount: number;
  issued: boolean;
  deliveryMode?: string;
  contexts?: PasswordResetContextOption[];
  selectionToken?: string;
};

export type MfaChallenge = {
  mfaToken: string;
  channel?: string;
  codePreview?: string;
  expiresInSeconds?: number;
};

export type SignUpContextOption = {
  contextId: string;
  tenantId?: string;
  organizationId?: string;
  organizationCode?: string;
  organizationName?: string;
  label: string;
};

async function authPost<T = unknown>(path: string, body: Record<string, unknown>): Promise<{ status: number; data: T; raw: any }> {
  const res = await fetch(`${API_PREFIX}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...clientAuthHeaders() },
    body: JSON.stringify(body),
  });
  let raw: any = null;
  const text = await res.text();
  try { raw = text ? JSON.parse(text) : null; } catch { raw = { message: text }; }
  const data = (raw?.data ?? raw) as T;
  return { status: res.status, data, raw };
}

export function mapLoginSession(
  session: Record<string, any>,
  fallbackEmail?: string,
): { token: string; tenantId?: string; user: AuthUser; organizationId?: string } {
  const token: string = session?.accessToken ?? session?.sessionToken ?? '';
  const jwtClaims = token ? decodeJwtPayload(token) : null;
  const tenantId: string | undefined =
    session?.tenantId ??
    (jwtClaims?.tid as string | undefined) ??
    (jwtClaims?.tenantId as string | undefined) ??
    undefined;
  const organizationId: string | undefined =
    session?.organizations?.[0]?.organizationId ??
    (jwtClaims?.oid as string | undefined) ??
    (jwtClaims?.organizationId as string | undefined) ??
    undefined;
  const user: AuthUser = {
    id: session?.id ?? '',
    email: session?.email ?? fallbackEmail ?? '',
    firstName: session?.firstName,
    lastName: session?.lastName,
    organizationId,
    businessActorId: session?.actorId,
    roles: session?.authorities ?? [],
    plan: session?.plan ?? 'FREE_TIER',
    onboardingStatus: session?.onboardingStatus ?? 'NOT_STARTED',
    onboardingStep: session?.onboardingStep,
    active: session?.status ? session.status === 'ACTIVE' : undefined,
  };
  return { token, tenantId, user, organizationId };
}

export function storeLoginSession(
  session: Record<string, any>,
  fallbackEmail?: string,
  organizationId?: string,
): AuthUser {
  const mapped = mapLoginSession(session, fallbackEmail);
  const resolvedOrg = organizationId ?? mapped.organizationId;
  useAuthStore.getState().setAuth(mapped.token, { ...mapped.user, organizationId: resolvedOrg }, mapped.tenantId);
  if (resolvedOrg) useAuthStore.getState().setOrganizationId(resolvedOrg);
  return { ...mapped.user, organizationId: resolvedOrg };
}

/** POST /auth/discover-sign-up-contexts */
export async function discoverSignUpContexts(organizationCode: string): Promise<{
  selectionToken: string;
  contexts: SignUpContextOption[];
}> {
  const { status, data, raw } = await authPost<{ selectionToken?: string; contexts?: any[] }>(
    '/auth/discover-sign-up-contexts',
    { organizationCode: organizationCode.trim() },
  );
  if (!status || status >= 400) {
    throw new Error(raw?.message || "Code d'organisation invalide.");
  }
  const selectionToken = data?.selectionToken;
  const contexts = (data?.contexts ?? []).map((ctx) => ({
    contextId: ctx.contextId,
    tenantId: ctx.tenantId,
    organizationId: ctx.organizationId,
    organizationCode: ctx.organizationCode,
    organizationName: ctx.organizationName,
    label: ctx.organizationName ?? ctx.organizationCode ?? ctx.organizationId ?? 'Organisation',
  }));
  if (!selectionToken || contexts.length === 0) {
    throw new Error("Aucune organisation trouvée pour ce code.");
  }
  return { selectionToken, contexts };
}

/** @deprecated Ne pas appeler avant discover-contexts : /auth/login exige X-Tenant-Id (500 sinon). */
export async function probeLoginMfa(principal: string, password: string): Promise<MfaChallenge | null> {
  const { status, data, raw } = await authPost<Record<string, any>>('/auth/login', { principal, password });
  if (status === 401) throw new Error('Email ou mot de passe invalide.');
  if (status >= 500) throw new Error(raw?.message || 'Erreur serveur lors de la connexion.');
  if (status !== 202) return null;
  const payload = unwrap<Record<string, any>>(data);
  if (payload?.status !== 'CONFIRM_MFA' && !payload?.mfaToken) return null;
  return {
    mfaToken: payload.mfaToken,
    channel: payload.channel ?? payload.mfaChannel,
    codePreview: payload.codePreview,
    expiresInSeconds: payload.expiresInSeconds,
  };
}

/** POST /auth/login/mfa/confirm */
export async function confirmLoginMfa(mfaToken: string, code: string, fallbackEmail?: string): Promise<AuthUser> {
  const { status, data, raw } = await authPost<Record<string, any>>('/auth/login/mfa/confirm', {
    mfaToken,
    code: code.trim(),
  });
  if (!status || status >= 400) {
    throw new Error(raw?.message || 'Code MFA invalide ou expiré.');
  }
  const session = unwrap<Record<string, any>>(raw) ?? data;
  if (!session?.accessToken && !session?.sessionToken) {
    throw new Error('Session MFA incomplète.');
  }
  return storeLoginSession(session, fallbackEmail);
}

/** Step 1: discover reset contexts. Step 2: issue reset email when context known. */
export async function forgotPasswordFlow(
  principal: string,
  contextId?: string,
  selectionToken?: string,
): Promise<ForgotPasswordResult> {
  if (selectionToken && contextId) {
    const { status, data, raw } = await authPost<Record<string, any>>('/auth/password-reset/issue', {
      selectionToken,
      contextId,
    });
    if (!status || status >= 400) {
      throw new Error(raw?.message || "Impossible d'envoyer l'email de réinitialisation.");
    }
    // `authPost()` renvoie déjà `raw.data` (ou `raw`), donc on ne doit pas re-wrap dans `{ data }`.
    const issued = unwrap<Record<string, any>>(data);
    return {
      principal,
      matchingAccountCount: 1,
      issued: true,
      deliveryMode: issued?.deliveryMode,
    };
  }

  const { status, data, raw } = await authPost<Record<string, any>>('/auth/forgot-password', { principal });
  if (!status || status >= 400) {
    throw new Error(raw?.message || 'Erreur lors de la demande de réinitialisation.');
  }
  // `authPost()` renvoie déjà le payload interne.
  const payload = unwrap<Record<string, any>>(data);
  const contexts: PasswordResetContextOption[] = (payload?.contexts ?? []).map((ctx: any) => ({
    contextId: ctx.contextId,
    tenantId: ctx.tenantId,
    userId: ctx.userId,
    email: ctx.email,
    username: ctx.username,
    label: ctx.email ?? ctx.username ?? ctx.contextId,
  }));

  const result: ForgotPasswordResult = {
    principal: payload?.principal ?? principal,
    matchingAccountCount: payload?.matchingAccountCount ?? contexts.length,
    issued: false,
    contexts,
    selectionToken: payload?.selectionToken,
  };

  if (contexts.length === 1 && payload?.selectionToken) {
    const issued = await forgotPasswordFlow(principal, contexts[0].contextId, payload.selectionToken);
    return { ...result, issued: true, deliveryMode: issued.deliveryMode };
  }

  return result;
}

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AuthUser {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  organizationId?: string;
  businessActorId?: string;
  roles: string[];
  plan: "FREE_TIER" | "FREELANCE" | "PROFESSIONAL";
  onboardingStatus: "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
  onboardingStep?: number;
  active?: boolean;
  photoUri?: string;
  orgLogoUri?: string;
  pendingOrgName?: string; // company name from sign-up, used to pre-fill org creation
}

interface AuthState {
  token: string | null;
  tenantId: string | null;
  user: AuthUser | null;
  organizationId: string | null;
  isAuthenticated: boolean;
  setAuth: (token: string, user: AuthUser, tenantId?: string) => void;
  setTenantId: (id: string) => void;
  setOrganizationId: (id: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      tenantId: null,
      user: null,
      organizationId: null,
      isAuthenticated: false,

      setAuth: (token, user, tenantId) =>
        set({
          token,
          user,
          tenantId: tenantId ?? null,
          organizationId: user.organizationId ?? null,
          isAuthenticated: true,
        }),

      setTenantId: (id) => set({ tenantId: id }),

      setOrganizationId: (id) => set({ organizationId: id }),

      logout: () =>
        set({
          token: null,
          tenantId: null,
          user: null,
          organizationId: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "comops-auth",
    }
  )
);

/** Decode the current auth JWT payload (in-memory token or localStorage). */
export function decodeAuthJwtPayload(): Record<string, unknown> | null {
  const token = getAuthToken();
  if (!token) return null;
  return decodeJwtPayload(token);
}

/** Decode a JWT access token payload (no signature verification). */
export function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const b64 = token.split(".")[1];
    if (!b64) return null;
    return JSON.parse(atob(b64.replace(/-/g, "+").replace(/_/g, "/")));
  } catch {
    return null;
  }
}

/** Returns true when the JWT `exp` claim is in the past. */
export function isAuthTokenExpired(token: string, skewSeconds = 30): boolean {
  try {
    const b64 = token.split(".")[1];
    if (!b64) return false;
    const payload = JSON.parse(atob(b64.replace(/-/g, "+").replace(/_/g, "/")));
    const exp = payload?.exp;
    if (typeof exp !== "number") return false;
    return Date.now() >= (exp - skewSeconds) * 1000;
  } catch {
    return false;
  }
}

/**
 * Tries to extract tenantId from the JWT payload.
 * Writes it to the store if found. No-op if already set.
 */
export function resolveTenantFromJwt(): string | null {
  const existing = useAuthStore.getState().tenantId ?? getStoredTenantId();
  if (existing) return existing;

  const payload = decodeAuthJwtPayload();
  if (!payload) return null;

  const tenantId =
    (payload.tenantId as string | undefined) ??
    (payload.tenant_id as string | undefined) ??
    (payload.tid as string | undefined) ??
    (payload.ctx as string | undefined) ??
    (payload.contextId as string | undefined) ??
    null;

  if (tenantId) {
    useAuthStore.getState().setTenantId(tenantId);
  }
  return tenantId;
}

/** Extract organizationId from JWT claims when not yet in the store. */
export function resolveOrganizationFromJwt(): string | null {
  const existing = useAuthStore.getState().organizationId ?? getStoredOrganizationId();
  if (existing) return existing;

  const payload = decodeAuthJwtPayload();
  if (!payload) return null;

  const organizationId =
    (payload.organizationId as string | undefined) ??
    (payload.org_id as string | undefined) ??
    (payload.oid as string | undefined) ??
    null;

  if (organizationId) {
    useAuthStore.getState().setOrganizationId(organizationId);
  }
  return organizationId;
}

/** Waits until the persisted auth store has rehydrated from localStorage. */
export function waitForAuthHydration(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (useAuthStore.persist.hasHydrated()) return Promise.resolve();
  return new Promise((resolve) => {
    const unsub = useAuthStore.persist.onFinishHydration(() => {
      unsub();
      resolve();
    });
  });
}

/** Token from in-memory store (fresh login) or localStorage (page reload). */
export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  const fromStore = useAuthStore.getState().token;
  if (fromStore) return fromStore;
  return getStoredToken();
}

/** Reads token synchronously from localStorage — safe to call outside React. */
export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("comops-auth");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.state?.token ?? null;
  } catch {
    return null;
  }
}

/** Reads tenantId synchronously from localStorage. */
export function getStoredTenantId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("comops-auth");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.state?.tenantId ?? null;
  } catch {
    return null;
  }
}

/** Reads organizationId synchronously from localStorage. */
export function getStoredOrganizationId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("comops-auth");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.state?.organizationId ?? null;
  } catch {
    return null;
  }
}

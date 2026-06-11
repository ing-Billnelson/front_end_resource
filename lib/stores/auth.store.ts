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

/**
 * Tries to extract tenantId from the JWT payload (sub-claim or custom claim).
 * Writes it to the store if found. No-op if already set.
 */
export function resolveTenantFromJwt(): string | null {
  try {
    const raw = localStorage.getItem("comops-auth");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const token: string | null = parsed?.state?.token ?? null;
    if (!token) return null;
    const existing: string | null = parsed?.state?.tenantId ?? null;
    if (existing) return existing;
    // Decode JWT payload
    const b64 = token.split(".")[1];
    if (!b64) return null;
    const payload = JSON.parse(atob(b64.replace(/-/g, "+").replace(/_/g, "/")));
    const tenantId: string | null =
      payload?.tenantId ?? payload?.tenant_id ?? payload?.tid ?? null;
    if (tenantId) {
      useAuthStore.getState().setTenantId(tenantId);
    }
    return tenantId;
  } catch {
    return null;
  }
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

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

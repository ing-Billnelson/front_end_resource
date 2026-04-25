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
  user: AuthUser | null;
  organizationId: string | null;
  isAuthenticated: boolean;
  setAuth: (token: string, user: AuthUser) => void;
  setOrganizationId: (id: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      organizationId: null,
      isAuthenticated: false,

      setAuth: (token, user) =>
        set({
          token,
          user,
          organizationId: user.organizationId ?? null,
          isAuthenticated: true,
        }),

      setOrganizationId: (id) => set({ organizationId: id }),

      logout: () =>
        set({
          token: null,
          user: null,
          organizationId: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "comops-auth",
      // persists token + user + organizationId across page reloads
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

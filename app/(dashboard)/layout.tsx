"use client";

import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { useSidebar } from "@/hooks/useSidebar";
import React, { useEffect, useState } from "react";
import { ComposeWindow } from "@/components/ui/compose-window";
import { useAuthStore, waitForAuthHydration, getAuthToken } from "@/lib/stores/auth.store";
import { resolveOrganizationId } from "@/lib/auth/resolve-org";
import { ensureApiSession } from "@/lib/auth/ensure-session";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isCollapsed } = useSidebar();
  const router = useRouter();
  // Children are not rendered until both tenantId and organizationId are
  // confirmed — prevents API calls going out without X-Tenant-Id / X-Organization-Id.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      await waitForAuthHydration();
      if (cancelled) return;

      if (!useAuthStore.getState().isAuthenticated || !getAuthToken()) {
        router.replace("/");
        return;
      }

      const session = await ensureApiSession();
      if (cancelled) return;
      if (!session) {
        router.replace("/");
        return;
      }

      const id = session.organizationId || (await resolveOrganizationId());
      if (cancelled) return;
      if (!id) {
        router.replace("/onboarding");
      } else {
        setReady(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [router]);

  if (!ready) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#f6f8fc]">
        <p className="text-muted-foreground text-sm">Chargement…</p>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-[#f6f8fc]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 pt-2">
          {children}
        </main>
      </div>
      <ComposeWindow />
    </div>
  );
}

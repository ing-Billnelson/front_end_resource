"use client";

import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { useSidebar } from "@/hooks/useSidebar";
import React, { useEffect, useState } from "react";
import { ComposeWindow } from "@/components/ui/compose-window";
import { useAuthStore } from "@/lib/stores/auth.store";
import { resolveOrganizationId } from "@/lib/auth/resolve-org";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isCollapsed } = useSidebar();
  const { isAuthenticated, organizationId } = useAuthStore();
  const router = useRouter();
  // Démarrer en mode "vérification" — les enfants ne rendent pas avant
  // que organizationId soit confirmé dans le store, pour éviter des appels
  // API sans X-Organization-Id.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/");
      return;
    }

    if (organizationId) {
      setReady(true);
      return;
    }

    resolveOrganizationId().then((id) => {
      if (!id) {
        router.replace("/onboarding");
      } else {
        setReady(true);
      }
    });
  }, [isAuthenticated, organizationId, router]);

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

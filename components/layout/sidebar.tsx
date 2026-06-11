"use client";

import { MainNav } from "./main-nav";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/hooks/useSidebar";
import { useNavigationStore } from "@/hooks/use-navigation-store";
import { modules } from "@/config/navigation";
import { Button } from "../ui/button";
import { PenSquare } from "lucide-react";
import { useCompose } from "@/hooks/use-compose-store";
import { CustomerForm } from "../customers/customer-form";
import { ProductForm } from "../products/product-form";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { useTiersStore } from "@/lib/tiers/store";
import { useAuthStore } from "@/lib/stores/auth.store";
import { useMemo } from "react";

function roleBadgeColor(role: string): { bg: string; text: string } {
  if (role.includes("ADMIN"))   return { bg: "#fce8e6", text: "#e53935" };
  if (role.includes("MANAGER")) return { bg: "#e8f0fe", text: "#1a73e8" };
  if (role.includes("OWNER"))   return { bg: "#fef7e0", text: "#f29900" };
  if (role.includes("COMMERCIAL")) return { bg: "#e6f4ea", text: "#34a853" };
  return { bg: "#f1f3f4", text: "#5f6368" };
}

function formatRole(role: string): string {
  return role
    .replace(/^ROLE_/, "")
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());
}

export function Sidebar() {
  const { isCollapsed } = useSidebar();
  const { activeModule, setActiveModule } = useNavigationStore();
  const { onOpen } = useCompose();
  const { openScheduler, tiers } = useTiersStore();
  const { user } = useAuthStore();

  const currentModuleData = modules[activeModule];

  // Compute tiers counts from store for badge display
  const tiersCounts = useMemo(() => ({
    client:      tiers.filter(t => t.type === 'client').length,
    fournisseur: tiers.filter(t => t.type === 'fournisseur').length,
    commercial:  tiers.filter(t => t.type === 'commercial').length,
    prospect:    tiers.filter(t => t.type === 'prospect').length,
  }), [tiers]);

  const handleCompose = () => {
    switch (activeModule) {
      case 'tiers':
        openScheduler();
        break;
      case 'ventes':
        onOpen({ title: 'Nouveau Client', content: <CustomerForm initialData={null} onSave={() => { }} /> });
        break;
      case 'stock':
        onOpen({ title: 'Nouvel Article', content: <ProductForm initialData={null} onSave={() => { }} /> });
        break;
      default:
        break;
    }
  };

  const primaryRole = user?.roles?.[0];
  const roleStyle = primaryRole ? roleBadgeColor(primaryRole) : null;

  return (
    <aside
      className={cn(
        "h-screen bg-[#f6f8fc] flex transition-all duration-300",
        isCollapsed ? "w-20" : "w-72"
      )}
    >
      {/* Module icon strip */}
      <div className="w-16 flex-shrink-0 flex flex-col items-center py-4 border-r border-[#e0e3e7] bg-white overflow-y-auto">
        <TooltipProvider delayDuration={0}>
          {Object.entries(modules).map(([key, module]) => {
            const Icon = module.icon;
            const isActive = activeModule === key;
            const color = module.color ?? "#5f6368";
            const bg = module.bg ?? "#f1f3f4";
            return (
              <Tooltip key={key}>
                <TooltipTrigger asChild>
                  <button
                    className={cn(
                      "mb-1 w-12 h-12 rounded-full flex items-center justify-center transition-all",
                      isActive ? "ring-2 ring-offset-1" : "hover:bg-[#f1f3f4]"
                    )}
                    style={{
                      backgroundColor: isActive ? color : "transparent",
                    }}
                    onClick={() => setActiveModule(key as any)}
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: isActive ? "#fff" : color }}
                    />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>{module.name}</p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </TooltipProvider>

        {/* User role at bottom of icon strip */}
        {!isCollapsed && roleStyle && primaryRole && (
          <div className="mt-auto mb-2 flex flex-col items-center gap-1">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ backgroundColor: roleStyle.bg, color: roleStyle.text }}
            >
              {formatRole(primaryRole).charAt(0)}
            </div>
          </div>
        )}
      </div>

      {!isCollapsed && (
        <div className="flex-1 flex flex-col pt-4 overflow-hidden">
          {/* Compose button */}
          <div className="px-3 mb-4">
            <Button
              onClick={handleCompose}
              className="w-full h-11 rounded-2xl shadow-sm font-semibold text-sm"
              style={{
                backgroundColor: currentModuleData.color ?? "#1a73e8",
              }}
            >
              <PenSquare className="mr-2 h-4 w-4" />
              {currentModuleData.composeActionLabel}
            </Button>
          </div>

          {/* Nav links */}
          <div className="flex-1 overflow-y-auto px-0">
            <MainNav
              links={currentModuleData.sidebarLinks}
              counts={activeModule === 'tiers' ? tiersCounts : {}}
            />
          </div>

          {/* User role badge at bottom */}
          {primaryRole && roleStyle && (
            <div className="px-3 py-3 border-t border-[#e0e3e7] flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ backgroundColor: roleStyle.bg, color: roleStyle.text }}
              >
                {formatRole(primaryRole).charAt(0)}
              </div>
              <span
                className="text-xs font-medium truncate"
                style={{ color: roleStyle.text }}
              >
                {formatRole(primaryRole)}
              </span>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}

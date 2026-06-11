"use client";

import { UserNav } from "./user-nav";
import { OrgSwitcher } from "./org-switcher";
import { Button } from "../ui/button";
import { Menu, Search, Settings, HelpCircle } from "lucide-react";
import { Input } from "../ui/input";
import { useSidebar } from "@/hooks/useSidebar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import Link from "next/link";
import { useAuthStore } from "@/lib/stores/auth.store";

export function Header() {
  const { isCollapsed, toggle } = useSidebar();
  const { user } = useAuthStore();

  return (
    <header className="flex-shrink-0 h-16 flex items-center px-4 md:px-6 bg-transparent">
      <Button variant="ghost" size="icon" className="mr-2" onClick={toggle}>
        <Menu className="h-5 w-5 text-gray-600" />
      </Button>
      {/* Org switcher in header */}
      <div className="mr-4">
        <OrgSwitcher />
      </div>

      <div className="flex-1 max-w-2xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            placeholder="Rechercher..."
            className="w-full bg-[#eaf1fb] rounded-full pl-10 pr-4 py-2 h-12 border-transparent focus:bg-white focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
          />
        </div>
      </div>

      <div className="flex-1" />

      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <HelpCircle className="h-5 w-5 text-gray-600" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Centre d'aide</DropdownMenuItem>
            <DropdownMenuItem>Formation</DropdownMenuItem>
            <DropdownMenuItem>Nouveautés</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Envoyer des commentaires</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5 text-gray-600" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <DropdownMenuLabel>Paramètres</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link href="/settings/company">Organisation</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings/agencies">Agences &amp; Sites</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings/business-actor">Mon Profil Pro</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings/users">Employés</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings/roles">Rôles &amp; Droits</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings/audits">Journal d'audit</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <UserNav />
      </div>
    </header>
  );
}
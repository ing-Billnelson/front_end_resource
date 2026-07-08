"use client";

import { UserNav } from "./user-nav";
import { OrgSwitcher } from "./org-switcher";
import { Button } from "../ui/button";
import { Menu, Settings, HelpCircle } from "lucide-react";
import { useSidebar } from "@/hooks/useSidebar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import Link from "next/link";
import { GlobalSearch } from "./global-search";

export function Header() {
  const { toggle } = useSidebar();

  return (
    <header className="flex-shrink-0 h-16 flex items-center px-4 md:px-6 bg-transparent">
      <Button variant="ghost" size="icon" className="mr-2" onClick={toggle}>
        <Menu className="h-5 w-5 text-[#5f6368]" />
      </Button>
      <div className="mr-4">
        <OrgSwitcher />
      </div>

      <div className="flex-1 max-w-2xl">
        <GlobalSearch />
      </div>

      <div className="flex-1" />

      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <HelpCircle className="h-5 w-5 text-[#5f6368]" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href="/support">Centre d&apos;aide</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/support#webinaires">Formation</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/support#changelog">Nouveautés</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5 text-[#5f6368]" />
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
              <Link href="/settings/audits">Journal d&apos;audit</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <UserNav />
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { SidebarLink } from "@/config/navigation";

interface MainNavProps {
  links: SidebarLink[];
  counts?: Record<string, number>;
}

export function MainNav({ links, counts = {} }: MainNavProps) {
  const pathname = usePathname();

  return (
    <nav className="grid gap-0.5 py-1">
      {links.map((link, index) => {
        const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
        const Icon = link.icon;
        const count = link.countKey ? (counts[link.countKey] ?? 0) : 0;

        return (
          <Link
            key={index}
            href={link.href}
            className={cn(
              "flex items-center gap-3 rounded-r-full rounded-l-none px-3 py-2 text-sm transition-colors",
              isActive
                ? "bg-[#e8f0fe] text-[#1a73e8] font-semibold"
                : "text-[#202124] hover:bg-[#f1f3f4]"
            )}
          >
            {/* Colored circle icon */}
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                backgroundColor: isActive ? (link.color ?? "#1a73e8") : (link.bg ?? "#f1f3f4"),
              }}
            >
              <Icon
                className="h-4 w-4"
                style={{ color: isActive ? "#fff" : (link.color ?? "#5f6368") }}
              />
            </div>

            <span className="flex-1 truncate">{link.title}</span>

            {/* Count badge (Gmail-style) */}
            {count > 0 && (
              <span
                className="text-[11px] font-semibold leading-none px-1.5 py-0.5 rounded-full"
                style={{
                  backgroundColor: link.bg ?? "#f1f3f4",
                  color: link.color ?? "#5f6368",
                }}
              >
                {count > 999 ? "999+" : count}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

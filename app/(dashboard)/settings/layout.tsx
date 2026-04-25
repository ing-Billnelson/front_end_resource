"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Building2, Users, Shield, ClipboardList, CalendarRange, Landmark, UserCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV = [
    { href: "/settings/company",       label: "Organisation",     icon: Building2 },
    { href: "/settings/agencies",      label: "Agences & Sites",  icon: Landmark },
    { href: "/settings/business-actor",label: "Mon Profil Pro",   icon: UserCircle },
    { href: "/settings/users",         label: "Employés",         icon: Users },
    { href: "/settings/roles",         label: "Rôles & Droits",   icon: Shield },
    { href: "/settings/audits",        label: "Journal d'audit",  icon: ClipboardList },
    { href: "/settings/fiscal-years",  label: "Exercices Fiscaux",icon: CalendarRange },
]

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
    const path = usePathname()

    return (
        <div className="h-full flex gap-4">
            {/* Sidebar */}
            <nav className="w-52 flex-shrink-0 flex flex-col gap-1 pt-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">
                    Paramètres
                </p>
                {NAV.map(({ href, label, icon: Icon }) => {
                    const active = path === href || path.startsWith(href + "/")
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                                active
                                    ? "bg-primary/10 text-primary font-medium"
                                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                            )}
                        >
                            <Icon className="h-4 w-4 flex-shrink-0" />
                            {label}
                        </Link>
                    )
                })}
            </nav>

            {/* Content */}
            <div className="flex-1 min-w-0 overflow-y-auto">
                {children}
            </div>
        </div>
    )
}

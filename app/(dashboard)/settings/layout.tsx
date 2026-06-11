"use client"

import { useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Building2, Users, Shield, ClipboardList, CalendarRange, Landmark, UserCircle, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuthStore, resolveTenantFromJwt } from "@/lib/stores/auth.store"
import { OrgSwitcher } from "@/components/layout/org-switcher"
import { AlertTriangle } from "lucide-react"

const NAV = [
    {
        href: "/settings/company",
        label: "Organisation",
        description: "Identité, légal, paramètres",
        icon: Building2,
        color: "#1a73e8",
        bg: "#e8f0fe",
    },
    {
        href: "/settings/business-actor",
        label: "Mon Profil Pro",
        description: "Informations professionnelles, photo",
        icon: UserCircle,
        color: "#f29900",
        bg: "#fef7e0",
    },
    {
        href: "/settings/agencies",
        label: "Agences & Sites",
        description: "Succursales et points de vente",
        icon: Landmark,
        color: "#34a853",
        bg: "#e6f4ea",
    },
    {
        href: "/settings/users",
        label: "Employés",
        description: "Comptes et accès utilisateurs",
        icon: Users,
        color: "#00897b",
        bg: "#e0f2f1",
    },
    {
        href: "/settings/roles",
        label: "Rôles & Droits",
        description: "Permissions et niveaux d'accès",
        icon: Shield,
        color: "#e53935",
        bg: "#fce8e6",
    },
    {
        href: "/settings/audits",
        label: "Journal d'audit",
        description: "Historique des actions",
        icon: ClipboardList,
        color: "#8e24aa",
        bg: "#f3e8fd",
    },
    {
        href: "/settings/fiscal-years",
        label: "Exercices Fiscaux",
        description: "Périodes comptables",
        icon: CalendarRange,
        color: "#1565c0",
        bg: "#e3f2fd",
    },
]

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
    const path = usePathname()
    const { user, tenantId } = useAuthStore()

    // Recover tenantId from JWT in an effect — never call setTenantId during render
    useEffect(() => {
        if (!tenantId) resolveTenantFromJwt()
    }, [tenantId])

    const sessionStale = !tenantId

    const displayName = user
        ? [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email
        : "Utilisateur"
    const initials = user
        ? [(user.firstName ?? "").charAt(0), (user.lastName ?? "").charAt(0)]
              .filter(Boolean).join("").toUpperCase() || user.email.charAt(0).toUpperCase()
        : "U"

    return (
        <div className="h-full flex flex-col bg-[#f1f3f4]">
            {/* Stale session warning */}
            {sessionStale && (
                <div className="bg-amber-50 border-b border-amber-200 px-6 py-2 flex items-center gap-2 text-sm text-amber-800">
                    <AlertTriangle className="h-4 w-4 flex-shrink-0 text-amber-500" />
                    <span>
                        Session incomplète — certaines données pourraient ne pas s'afficher.{" "}
                        <a href="/" className="underline font-medium">Déconnectez-vous puis reconnectez-vous</a> pour rafraîchir votre session.
                    </span>
                </div>
            )}
            {/* Google Account-style profile header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
                <div className="relative flex-shrink-0">
                    {user?.photoUri ? (
                        <img
                            src={user.photoUri}
                            alt={displayName}
                            className="w-14 h-14 rounded-full object-cover ring-2 ring-[#e8f0fe]"
                        />
                    ) : (
                        <div className="w-14 h-14 rounded-full bg-[#f29900] flex items-center justify-center ring-2 ring-[#fef7e0]">
                            <span className="text-white text-lg font-medium">{initials}</span>
                        </div>
                    )}
                </div>
                <div className="flex-1 min-w-0">
                    <h1 className="text-base font-medium text-[#202124]">{displayName}</h1>
                    <p className="text-sm text-[#5f6368]">{user?.email}</p>
                    <div className="flex items-center gap-3 mt-1">
                        <Link
                            href="/settings/business-actor"
                            className="text-xs text-[#1a73e8] hover:underline"
                        >
                            Gérer votre profil
                        </Link>
                        {user?.roles?.[0] && (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8]">
                                {user.roles[0].replace(/^ROLE_/, "").replace(/_/g, " ")}
                            </span>
                        )}
                    </div>
                </div>
                {/* Organisation switcher */}
                <div className="flex-shrink-0 border-l border-[#f1f3f4] pl-4">
                    <p className="text-[10px] text-[#5f6368] mb-1 font-medium uppercase tracking-wide">Organisation active</p>
                    <OrgSwitcher />
                </div>
            </div>

            <div className="flex flex-1 min-h-0">
                {/* Sidebar */}
                <nav className="w-64 flex-shrink-0 bg-white border-r border-gray-200 py-4 overflow-y-auto">
                    {NAV.map(({ href, label, description, icon: Icon, color, bg }) => {
                        const active = path === href || path.startsWith(href + "/")
                        return (
                            <Link
                                key={href}
                                href={href}
                                className={cn(
                                    "flex items-center gap-3 mx-2 px-3 py-3 rounded-xl transition-colors group",
                                    active ? "bg-[#e8f0fe]" : "hover:bg-gray-50"
                                )}
                            >
                                {/* Colored circle icon */}
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                                    style={{ backgroundColor: active ? color : bg }}
                                >
                                    <Icon
                                        className="h-5 w-5"
                                        style={{ color: active ? "#fff" : color }}
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className={cn(
                                        "text-sm font-medium leading-none",
                                        active ? "text-[#1a73e8]" : "text-[#202124]"
                                    )}>
                                        {label}
                                    </p>
                                    <p className="text-xs text-[#5f6368] mt-0.5 truncate">{description}</p>
                                </div>
                                {active && (
                                    <ChevronRight className="h-4 w-4 text-[#1a73e8] flex-shrink-0" />
                                )}
                            </Link>
                        )
                    })}
                </nav>

                {/* Content */}
                <div className="flex-1 min-w-0 overflow-y-auto p-6">
                    {children}
                </div>
            </div>
        </div>
    )
}

"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Building2, Users, Shield, ClipboardList, CalendarRange, Landmark, UserCircle, ChevronRight, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuthStore, resolveTenantFromJwt } from "@/lib/stores/auth.store"
import { OrgSwitcher } from "@/components/layout/org-switcher"
import { OrganizationsService } from "@/lib/services/OrganizationsService"
import { ProfileCoverHeader } from "@/components/ui/profile-cover-header"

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
    const { user, tenantId, organizationId } = useAuthStore()
    const [orgLogoUri, setOrgLogoUri] = useState<string | undefined>(user?.orgLogoUri)
    const [orgName, setOrgName] = useState<string | undefined>()

    useEffect(() => {
        if (!tenantId) resolveTenantFromJwt()
    }, [tenantId])

    useEffect(() => {
        let cancelled = false
        OrganizationsService.getMyOrganizations()
            .then((orgs) => {
                if (cancelled) return
                const active = orgs.find((o: any) => o.id === organizationId) ?? orgs[0]
                setOrgLogoUri(active?.logoUri ?? user?.orgLogoUri)
                setOrgName(active?.name)
            })
            .catch(() => {
                if (!cancelled) setOrgLogoUri(user?.orgLogoUri)
            })
        return () => { cancelled = true }
    }, [organizationId, user?.orgLogoUri])

    const sessionStale = !tenantId

    const displayName = user
        ? [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email
        : "Utilisateur"

    return (
        <div className="h-full flex flex-col bg-[#f1f3f4]">
            {sessionStale && (
                <div className="bg-amber-50 border-b border-amber-200 px-6 py-2 flex items-center gap-2 text-sm text-amber-800">
                    <AlertTriangle className="h-4 w-4 flex-shrink-0 text-amber-500" />
                    <span>
                        Session incomplète — certaines données pourraient ne pas s&apos;afficher.{" "}
                        <a href="/" className="underline font-medium">Déconnectez-vous puis reconnectez-vous</a> pour rafraîchir votre session.
                    </span>
                </div>
            )}

            <div className="px-6 pt-4 pb-3">
                <ProfileCoverHeader
                    coverSrc={orgLogoUri}
                    coverName={orgName || "Organisation"}
                    avatarSrc={user?.photoUri}
                    displayName={displayName}
                    subtitle={orgName}
                    email={user?.email}
                    badge={user?.roles?.[0] ? (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8]">
                            {user.roles[0].replace(/^ROLE_/, "").replace(/_/g, " ")}
                        </span>
                    ) : undefined}
                    actions={
                        <div className="flex flex-col items-end gap-2">
                            <Link
                                href="/settings/business-actor"
                                className="text-xs font-medium text-[#1a73e8] hover:underline"
                            >
                                Gérer votre profil
                            </Link>
                            <div className="border border-[#dadce0] rounded-xl px-3 py-2 bg-white">
                                <p className="text-[10px] text-[#5f6368] mb-1 font-medium uppercase tracking-wide">
                                    Organisation active
                                </p>
                                <OrgSwitcher />
                            </div>
                        </div>
                    }
                />
            </div>

            <div className="flex flex-1 min-h-0 px-6 pb-4 gap-4">
                <nav className="w-64 flex-shrink-0 bg-white border border-[#dadce0] rounded-xl py-4 overflow-y-auto shadow-sm">
                    {NAV.map(({ href, label, description, icon: Icon, color, bg }) => {
                        const active = path === href || path.startsWith(href + "/")
                        return (
                            <Link
                                key={href}
                                href={href}
                                className={cn(
                                    "flex items-center gap-3 mx-2 px-3 py-3 rounded-xl transition-colors group",
                                    active ? "bg-[#e8f0fe]" : "hover:bg-gray-50",
                                )}
                            >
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
                                        active ? "text-[#1a73e8]" : "text-[#202124]",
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

                <div className="flex-1 min-w-0 overflow-y-auto">
                    {children}
                </div>
            </div>
        </div>
    )
}

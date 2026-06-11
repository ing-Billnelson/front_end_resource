"use client"

import Link from "next/link"
import { Building2, Users, Shield, ClipboardList, CalendarRange, Landmark, UserCircle, ChevronRight } from "lucide-react"
import { useAuthStore } from "@/lib/stores/auth.store"

const CATEGORIES = [
    {
        href: "/settings/company",
        label: "Organisation",
        description: "Identité, forme juridique, logo et paramètres légaux",
        icon: Building2,
        color: "#1a73e8",
        bg: "#e8f0fe",
    },
    {
        href: "/settings/business-actor",
        label: "Mon Profil Pro",
        description: "Informations professionnelles, photo de profil",
        icon: UserCircle,
        color: "#f29900",
        bg: "#fef7e0",
    },
    {
        href: "/settings/agencies",
        label: "Agences & Sites",
        description: "Succursales, points de vente et sites secondaires",
        icon: Landmark,
        color: "#34a853",
        bg: "#e6f4ea",
    },
    {
        href: "/settings/users",
        label: "Employés",
        description: "Comptes utilisateurs, invitations et accès",
        icon: Users,
        color: "#00897b",
        bg: "#e0f2f1",
    },
    {
        href: "/settings/roles",
        label: "Rôles & Droits",
        description: "Permissions, niveaux d'accès et politique de sécurité",
        icon: Shield,
        color: "#e53935",
        bg: "#fce8e6",
    },
    {
        href: "/settings/audits",
        label: "Journal d'audit",
        description: "Historique des actions et traçabilité des opérations",
        icon: ClipboardList,
        color: "#8e24aa",
        bg: "#f3e8fd",
    },
    {
        href: "/settings/fiscal-years",
        label: "Exercices Fiscaux",
        description: "Périodes comptables et exercices OHADA",
        icon: CalendarRange,
        color: "#1565c0",
        bg: "#e3f2fd",
    },
]

export default function SettingsPage() {
    const { user } = useAuthStore()

    const displayName = user
        ? [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email
        : "Utilisateur"

    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h2 className="text-xl font-medium text-[#202124]">Paramètres</h2>
                <p className="text-sm text-[#5f6368] mt-0.5">
                    Gérez votre organisation, votre profil et les accès de votre équipe.
                </p>
            </div>

            {/* Bonjour card */}
            <div className="bg-white rounded-2xl border border-[#dadce0] p-6 flex items-center gap-4">
                <div className="flex-shrink-0">
                    {user?.photoUri ? (
                        <img
                            src={user.photoUri}
                            alt={displayName}
                            className="w-14 h-14 rounded-full object-cover ring-2 ring-[#e8f0fe]"
                        />
                    ) : (
                        <div className="w-14 h-14 rounded-full bg-[#1a73e8] flex items-center justify-center">
                            <span className="text-white text-2xl font-medium">
                                {displayName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)}
                            </span>
                        </div>
                    )}
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-base font-medium text-[#202124]">Bonjour, {displayName.split(" ")[0]}</p>
                    <p className="text-sm text-[#5f6368] mt-0.5 truncate">{user?.email}</p>
                </div>
                <Link
                    href="/settings/business-actor"
                    className="flex-shrink-0 text-sm text-[#1a73e8] hover:underline"
                >
                    Modifier le profil
                </Link>
            </div>

            {/* Category grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CATEGORIES.map(({ href, label, description, icon: Icon, color, bg }) => (
                    <Link
                        key={href}
                        href={href}
                        className="bg-white rounded-2xl border border-[#dadce0] p-5 flex items-start gap-4 hover:shadow-md transition-shadow group"
                    >
                        <div
                            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ backgroundColor: bg }}
                        >
                            <Icon className="h-6 w-6" style={{ color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[#202124]">{label}</p>
                            <p className="text-xs text-[#5f6368] mt-0.5 leading-relaxed">{description}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-[#5f6368] mt-1 flex-shrink-0 group-hover:text-[#1a73e8] transition-colors" />
                    </Link>
                ))}
            </div>
        </div>
    )
}

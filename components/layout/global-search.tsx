"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import {
    Search, Users2, Truck, Briefcase, Target, Building2, Package, FileText, X,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { useTiersStore } from "@/lib/tiers/store"
import { useAuthStore } from "@/lib/stores/auth.store"
import type { Tier } from "@/types/tiers"

type ResultItem = {
    id: string
    label: string
    subtitle: string
    href: string
    icon: React.ElementType
}

const STATIC_PAGES: ResultItem[] = [
    { id: "p-clients", label: "Clients", subtitle: "Répertoire tiers", href: "/tiers/clients", icon: Users2 },
    { id: "p-fournisseurs", label: "Fournisseurs", subtitle: "Répertoire tiers", href: "/tiers/fournisseurs", icon: Truck },
    { id: "p-commerciaux", label: "Commerciaux", subtitle: "Répertoire tiers", href: "/tiers/commerciaux", icon: Briefcase },
    { id: "p-prospects", label: "Prospects", subtitle: "Répertoire tiers", href: "/tiers/prospects", icon: Target },
    { id: "p-produits", label: "Produits", subtitle: "Catalogue", href: "/products", icon: Package },
    { id: "p-factures", label: "Factures", subtitle: "Documents", href: "/invoices", icon: FileText },
    { id: "p-settings", label: "Paramètres", subtitle: "Organisation", href: "/settings", icon: Building2 },
]

function tierHref(tier: Tier): string {
    switch (tier.type) {
        case "client": return `/tiers/clients/${tier.id}`
        case "fournisseur": return `/tiers/fournisseurs/${tier.id}`
        case "commercial": return `/tiers/commerciaux/${tier.id}`
        case "prospect": return `/tiers/prospects/${tier.id}`
        default: return "/tiers"
    }
}

function tierIcon(type: Tier["type"]) {
    switch (type) {
        case "client": return Users2
        case "fournisseur": return Truck
        case "commercial": return Briefcase
        case "prospect": return Target
        default: return Users2
    }
}

export function GlobalSearch() {
    const router = useRouter()
    const { tiers, fetchTiers } = useTiersStore()
    const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
    const [query, setQuery] = useState("")
    const [open, setOpen] = useState(false)

    useEffect(() => {
        if (isAuthenticated && tiers.length === 0) {
            fetchTiers().catch(() => undefined)
        }
    }, [isAuthenticated, tiers.length, fetchTiers])

    const results = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return [] as ResultItem[]

        const pages = STATIC_PAGES.filter(
            (p) => p.label.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q),
        )

        const tierResults: ResultItem[] = tiers
            .filter((t) => {
                const hay = [
                    t.name,
                    t.email,
                    t.phoneNumber,
                    t.code,
                    (t as any).shortName,
                    (t as any).city,
                ]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase()
                return hay.includes(q)
            })
            .slice(0, 8)
            .map((t) => ({
                id: t.id,
                label: t.name,
                subtitle: [t.code, t.email, t.phoneNumber].filter(Boolean).join(" · "),
                href: tierHref(t),
                icon: tierIcon(t.type),
            }))

        return [...tierResults, ...pages].slice(0, 12)
    }, [query, tiers])

    const go = (href: string) => {
        setOpen(false)
        setQuery("")
        router.push(href)
    }

    return (
        <div className="relative w-full max-w-2xl">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#5f6368]" />
                <Input
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value)
                        setOpen(true)
                    }}
                    onFocus={() => setOpen(true)}
                    onKeyDown={(e) => {
                        if (e.key === "Escape") setOpen(false)
                        if (e.key === "Enter" && results[0]) {
                            e.preventDefault()
                            go(results[0].href)
                        }
                    }}
                    placeholder="Rechercher..."
                    className="w-full bg-[#eaf1fb] rounded-full pl-10 pr-10 py-2 h-12 border-transparent focus:bg-white focus:border-[#1a73e8] focus:ring-2 focus:ring-[#d2e3fc] placeholder:text-[#5f6368]"
                />
                {query && (
                    <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5f6368] hover:text-[#202124]"
                        onClick={() => { setQuery(""); setOpen(false) }}
                    >
                        <X className="h-4 w-4" />
                    </button>
                )}
            </div>

            {open && query.trim() && (
                <>
                    <button
                        type="button"
                        className="fixed inset-0 z-40 cursor-default"
                        aria-label="Fermer la recherche"
                        onClick={() => setOpen(false)}
                    />
                    <div className="absolute z-50 mt-2 w-full rounded-xl border border-[#dadce0] bg-white shadow-xl overflow-hidden">
                        {results.length === 0 ? (
                            <p className="px-4 py-6 text-sm text-[#5f6368] text-center">
                                Aucun résultat pour « {query} »
                            </p>
                        ) : (
                            <ul className="max-h-80 overflow-y-auto py-1">
                                {results.map((r) => {
                                    const Icon = r.icon
                                    return (
                                        <li key={r.id}>
                                            <button
                                                type="button"
                                                onClick={() => go(r.href)}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-[#e8f0fe] transition-colors"
                                            >
                                                <span className="w-9 h-9 rounded-full bg-[#e8f0fe] flex items-center justify-center shrink-0">
                                                    <Icon className="h-4 w-4 text-[#1a73e8]" />
                                                </span>
                                                <span className="min-w-0">
                                                    <span className="block text-sm font-medium text-[#202124] truncate">{r.label}</span>
                                                    <span className="block text-xs text-[#5f6368] truncate">{r.subtitle}</span>
                                                </span>
                                            </button>
                                        </li>
                                    )
                                })}
                            </ul>
                        )}
                    </div>
                </>
            )}
        </div>
    )
}

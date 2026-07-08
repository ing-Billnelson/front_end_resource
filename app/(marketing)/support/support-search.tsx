"use client"

import { useMemo, useState } from "react"
import { Search, HelpCircle, ArrowRight, ChevronDown, BookOpen, Video, MessageSquare, FileText, Mail } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const CATEGORIES = [
    {
        id: "docs",
        icon: BookOpen,
        color: "#1a73e8",
        bg: "#e8f0fe",
        title: "Documentation",
        description: "Guides complets pour chaque module : CRM, Ventes, Stock, Comptabilité, RH…",
        links: [
            "Démarrage rapide (30 min)",
            "Guide CRM & Tiers",
            "Configurer la comptabilité OHADA",
            "Gérer son stock et ses entrepôts",
            "Paramétrer la paie CNPS",
            "Intégrations & API REST",
        ],
    },
    {
        id: "tutorials",
        icon: Video,
        color: "#F27121",
        bg: "#FFF4EC",
        title: "Tutoriels vidéo",
        description: "Des vidéos pas-à-pas pour chaque fonctionnalité, de la configuration à l'usage avancé.",
        links: [
            "Créer votre première organisation",
            "Importer vos contacts clients",
            "Émettre une facture conforme",
            "Clôturer votre première caisse",
            "Générer un bulletin de paie",
            "Exporter vos états financiers",
        ],
    },
    {
        id: "webinaires",
        icon: MessageSquare,
        color: "#0B1F3A",
        bg: "#EFF6FF",
        title: "Webinaires",
        description: "Sessions de formation en direct, chaque semaine. Posez vos questions en temps réel.",
        links: [
            "Prise en main de KSM (tous les lundis)",
            "Comptabilité OHADA avec KSM",
            "Optimiser sa gestion RH",
            "KSM pour les cabinets comptables",
            "Replays des dernières sessions",
            "Calendrier complet des événements",
        ],
    },
    {
        id: "migration",
        icon: FileText,
        color: "#F27121",
        bg: "#FFF4EC",
        title: "Migration & Import",
        description: "Migrez vos données depuis Excel, Sage, Odoo ou tout autre système en toute sécurité.",
        links: [
            "Modèle d'import clients/fournisseurs",
            "Modèle d'import produits",
            "Migrer depuis Excel",
            "Migrer depuis Sage",
            "Migrer depuis Odoo",
            "Importer un plan comptable existant",
        ],
    },
]

const FAQ_ITEMS = [
    {
        q: "Comment importer mes clients existants ?",
        a: "Téléchargez notre modèle Excel depuis Paramètres > Import. Remplissez les colonnes requises (nom, email, téléphone) et importez. KSM valide chaque ligne avant import.",
    },
    {
        q: "Peut-on utiliser KSM à plusieurs simultanément ?",
        a: "Oui. Chaque plan inclut plusieurs utilisateurs. Les droits d'accès sont configurables par rôle (administrateur, commercial, comptable, etc.).",
    },
    {
        q: "Comment fonctionne la sauvegarde des données ?",
        a: "Vos données sont sauvegardées automatiquement toutes les heures sur des serveurs redondants. Un export manuel est disponible à tout moment.",
    },
    {
        q: "KSM fonctionne-t-il sans connexion internet ?",
        a: "KSM est une application cloud. Une connexion internet est requise. Une version offline partielle (caisse et saisie de commandes) est en cours de développement.",
    },
    {
        q: "Puis-je personnaliser les modèles de factures ?",
        a: "Oui, depuis Paramètres > Documents. Vous pouvez intégrer votre logo, vos couleurs, votre pied de page légal et choisir parmi plusieurs mises en page.",
    },
    {
        q: "Comment sont gérés les accès de mon équipe ?",
        a: "Invitez vos collaborateurs depuis Paramètres > Équipe. Assignez-leur un rôle prédéfini ou créez des rôles personnalisés avec des permissions granulaires par module.",
    },
]

export function SupportSearchContent() {
    const [query, setQuery] = useState("")
    const q = query.trim().toLowerCase()

    const filteredCategories = useMemo(() => {
        if (!q) return CATEGORIES
        return CATEGORIES.map((cat) => ({
            ...cat,
            links: cat.links.filter(
                (l) =>
                    l.toLowerCase().includes(q) ||
                    cat.title.toLowerCase().includes(q) ||
                    cat.description.toLowerCase().includes(q),
            ),
        })).filter(
            (cat) =>
                cat.links.length > 0 ||
                cat.title.toLowerCase().includes(q) ||
                cat.description.toLowerCase().includes(q),
        )
    }, [q])

    const filteredFaq = useMemo(() => {
        if (!q) return FAQ_ITEMS
        return FAQ_ITEMS.filter(
            (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q),
        )
    }, [q])

    return (
        <>
            <section className="pt-20 pb-12 px-6 lg:px-8 text-center bg-gradient-to-b from-[#EFF6FF] via-white to-[#FFF4EC]">
                <div className="max-w-2xl mx-auto">
                    <Badge className="mb-6 bg-[#e8f0fe] text-[#1a73e8] border-none">Centre d&apos;aide</Badge>
                    <h1 className="text-4xl font-bold text-[#0B1F3A] mb-4">Comment pouvons-nous vous aider ?</h1>
                    <p className="text-[#5f6368] text-lg mb-8">
                        Documentation, vidéos, webinaires, FAQ — tout est là.
                    </p>
                    <div className="relative max-w-lg mx-auto">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5f6368]" />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Rechercher dans la documentation…"
                            className="w-full border border-[#dadce0] rounded-2xl pl-11 pr-12 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a73e8] focus:border-[#1a73e8] shadow-sm bg-white"
                        />
                        <HelpCircle className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#F27121]" />
                    </div>
                    {q && (
                        <p className="mt-3 text-sm text-[#5f6368]">
                            {filteredCategories.reduce((n, c) => n + c.links.length, 0) + filteredFaq.length} résultat(s) pour « {query} »
                        </p>
                    )}
                </div>
            </section>

            <section className="py-16 px-6 lg:px-8">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
                    {filteredCategories.length === 0 ? (
                        <p className="md:col-span-2 text-center text-[#5f6368] py-10">Aucun article trouvé.</p>
                    ) : (
                        filteredCategories.map((cat) => (
                            <div key={cat.id} id={cat.id} className="rounded-2xl border border-[#dadce0] p-6 scroll-mt-20 bg-white">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: cat.bg }}>
                                        <cat.icon className="h-5 w-5" style={{ color: cat.color }} />
                                    </div>
                                    <div>
                                        <h2 className="font-bold text-[#0B1F3A]">{cat.title}</h2>
                                        <p className="text-xs text-[#5f6368]">{cat.description}</p>
                                    </div>
                                </div>
                                <ul className="space-y-2">
                                    {cat.links.map((l) => (
                                        <li key={l}>
                                            <a
                                                href={`#${cat.id}`}
                                                className="flex items-center gap-2 text-sm text-[#5f6368] hover:text-[#1a73e8] transition-colors py-1 group"
                                            >
                                                <ArrowRight className="h-3.5 w-3.5 text-[#dadce0] group-hover:text-[#F27121] flex-shrink-0" />
                                                {l}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))
                    )}
                </div>
            </section>

            <section id="faq" className="py-20 px-6 lg:px-8 bg-[#f8f9fa] scroll-mt-20">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-[#0B1F3A] text-center mb-12">Questions fréquentes</h2>
                    <div className="space-y-4">
                        {filteredFaq.length === 0 ? (
                            <p className="text-center text-[#5f6368]">Aucune FAQ correspondante.</p>
                        ) : (
                            filteredFaq.map((item) => (
                                <details
                                    key={item.q}
                                    open={!!q}
                                    className="group bg-white rounded-2xl border border-[#dadce0] overflow-hidden"
                                >
                                    <summary className="flex items-center justify-between px-6 py-4 cursor-pointer list-none">
                                        <span className="font-medium text-[#0B1F3A] text-sm">{item.q}</span>
                                        <ChevronDown className="h-4 w-4 text-[#5f6368] flex-shrink-0 group-open:rotate-180 transition-transform" />
                                    </summary>
                                    <div className="px-6 pb-5 text-sm text-[#5f6368] leading-relaxed border-t border-[#f1f3f4] pt-4">
                                        {item.a}
                                    </div>
                                </details>
                            ))
                        )}
                    </div>
                </div>
            </section>

            <section className="py-16 px-6 lg:px-8">
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
                    <div className="rounded-2xl bg-[#1a73e8] text-white p-8">
                        <Mail className="h-8 w-8 text-blue-200 mb-4" />
                        <h3 className="text-xl font-bold mb-2">Support par email</h3>
                        <p className="text-blue-100 text-sm mb-6">Réponse garantie sous 24 h ouvrées.</p>
                        <a
                            href="mailto:support@ksm-platform.com"
                            className="inline-flex items-center gap-2 bg-white text-[#1a73e8] font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-[#e8f0fe] transition-colors"
                        >
                            Écrire au support <ArrowRight className="h-4 w-4" />
                        </a>
                    </div>
                    <div className="rounded-2xl border border-[#dadce0] p-8 bg-white">
                        <MessageSquare className="h-8 w-8 text-[#F27121] mb-4" />
                        <h3 className="text-xl font-bold text-[#0B1F3A] mb-2">Chat en direct</h3>
                        <p className="text-[#5f6368] text-sm mb-6">Disponible depuis votre tableau de bord KSM. Lun–Ven, 8h–18h.</p>
                        <Link
                            href="/onboarding"
                            className="inline-flex items-center gap-2 bg-[#0B1F3A] text-white font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-[#16325c] transition-colors"
                        >
                            Accéder à mon espace <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}

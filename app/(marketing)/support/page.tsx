import type { Metadata } from "next";
import { BookOpen, Video, HelpCircle, MessageSquare, FileText, Mail, ArrowRight, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Support & Documentation — KSM",
    description: "Centre d'aide KSM : documentation, FAQ, tutoriels vidéo, webinaires et support technique.",
};

const CATEGORIES = [
    {
        id: "docs",
        icon: BookOpen,
        color: "#2563EB",
        bg: "#EFF6FF",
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
        color: "#16A34A",
        bg: "#F0FDF4",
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
        color: "#7C3AED",
        bg: "#F5F3FF",
        title: "Webinaires",
        description: "Sessions de formation en direct, chaque semaine. Posez vos questions en temps réel.",
        links: [
            "Prise en main de KSM (tous les lundis)",
            "Comptabilité OHADA avec KSM",
            "Optimiser sa gestion RH",
            "KSM pour les cabinets comptables",
            "Réplays des dernières sessions",
            "Calendrier complet des événements",
        ],
    },
    {
        id: "migration",
        icon: FileText,
        color: "#D97706",
        bg: "#FFFBEB",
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
];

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
];

export default function SupportPage() {
    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="pt-20 pb-12 px-6 lg:px-8 text-center bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-2xl mx-auto">
                    <Badge className="mb-6 bg-gray-100 text-gray-700 border-none">Centre d'aide</Badge>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Comment pouvons-nous vous aider ?</h1>
                    <p className="text-gray-500 text-lg mb-8">
                        Documentation, vidéos, webinaires, FAQ — tout est là.
                    </p>
                    <div className="relative max-w-lg mx-auto">
                        <input
                            type="search"
                            placeholder="Rechercher dans la documentation…"
                            className="w-full border border-gray-200 rounded-2xl px-5 py-3.5 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                        />
                        <HelpCircle className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    </div>
                </div>
            </section>

            {/* Catégories */}
            <section className="py-16 px-6 lg:px-8">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
                    {CATEGORIES.map((cat) => (
                        <div key={cat.id} id={cat.id} className="rounded-2xl border border-gray-100 p-6 scroll-mt-20">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: cat.bg }}>
                                    <cat.icon className="h-5 w-5" style={{ color: cat.color }} />
                                </div>
                                <div>
                                    <h2 className="font-bold text-gray-900">{cat.title}</h2>
                                    <p className="text-xs text-gray-500">{cat.description}</p>
                                </div>
                            </div>
                            <ul className="space-y-2">
                                {cat.links.map((l) => (
                                    <li key={l}>
                                        <a
                                            href="#"
                                            className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors py-1 group"
                                        >
                                            <ArrowRight className="h-3.5 w-3.5 text-gray-300 group-hover:text-blue-500 flex-shrink-0" />
                                            {l}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="py-20 px-6 lg:px-8 bg-gray-50 scroll-mt-20">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Questions fréquentes</h2>
                    <div className="space-y-4">
                        {FAQ_ITEMS.map((item) => (
                            <details
                                key={item.q}
                                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden"
                            >
                                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer list-none">
                                    <span className="font-medium text-gray-900 text-sm">{item.q}</span>
                                    <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0 group-open:rotate-180 transition-transform" />
                                </summary>
                                <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-50 pt-4">
                                    {item.a}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact support */}
            <section className="py-16 px-6 lg:px-8">
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
                    <div className="rounded-2xl bg-blue-600 text-white p-8">
                        <Mail className="h-8 w-8 text-blue-200 mb-4" />
                        <h3 className="text-xl font-bold mb-2">Support par email</h3>
                        <p className="text-blue-100 text-sm mb-6">Réponse garantie sous 24 h ouvrées.</p>
                        <a
                            href="mailto:support@ksm-platform.com"
                            className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors"
                        >
                            Écrire au support <ArrowRight className="h-4 w-4" />
                        </a>
                    </div>
                    <div className="rounded-2xl border border-gray-100 p-8">
                        <MessageSquare className="h-8 w-8 text-gray-400 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Chat en direct</h3>
                        <p className="text-gray-500 text-sm mb-6">Disponible depuis votre tableau de bord KSM. Lun–Ven, 8h–18h.</p>
                        <Link
                            href="/onboarding"
                            className="inline-flex items-center gap-2 bg-gray-900 text-white font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-gray-800 transition-colors"
                        >
                            Accéder à mon espace <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

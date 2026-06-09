import type { Metadata } from "next";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
    title: "Blog — KSM Opérations Commerciales",
    description: "Actualités, conseils de gestion, tutoriels OHADA et témoignages d'entreprises africaines.",
};

const FEATURED = {
    slug: "gestion-tresorerie-pme-afrique",
    category: "Trésorerie",
    title: "Comment maîtriser sa trésorerie quand on est une PME africaine",
    excerpt:
        "Le pilotage de la trésorerie est souvent la première cause d'échec des PME. Voici les 5 indicateurs à surveiller chaque semaine pour ne jamais être pris de court.",
    author: "Équipe KSM",
    date: "5 juin 2025",
    readTime: "7 min",
    tag: "Guide",
};

const ARTICLES = [
    {
        slug: "facturation-conforme-ohada",
        category: "Comptabilité",
        title: "Facturation conforme OHADA : ce que votre facture doit obligatoirement mentionner",
        excerpt: "Numéro de contribuable, mentions légales, TVA… Les factures non conformes exposent les entreprises à des redressements. Check-list complète.",
        date: "28 mai 2025",
        readTime: "5 min",
    },
    {
        slug: "crm-relance-clients",
        category: "CRM",
        title: "Automatiser ses relances clients sans paraître insistant",
        excerpt: "Les impayés coûtent cher. Découvrez comment mettre en place un cycle de relance efficace qui préserve la relation commerciale.",
        date: "20 mai 2025",
        readTime: "4 min",
    },
    {
        slug: "gestion-stock-entrepot",
        category: "Stock",
        title: "Comment réduire ses pertes de stock de 30 % en un trimestre",
        excerpt: "Traçabilité, inventaires tournants, seuils d'alerte — trois pratiques simples qui changent tout pour une PME de distribution.",
        date: "12 mai 2025",
        readTime: "6 min",
    },
    {
        slug: "paie-cnps-cameroun",
        category: "RH",
        title: "Calculer et déclarer la CNPS au Cameroun : guide pratique 2025",
        excerpt: "Taux, plafonds, délais de déclaration — tout ce qu'un employeur doit savoir pour être en règle avec la Caisse Nationale de Prévoyance Sociale.",
        date: "3 mai 2025",
        readTime: "8 min",
    },
    {
        slug: "digitalisation-pme-afrique",
        category: "Tendances",
        title: "Digitalisation des PME en Afrique centrale : où en est-on en 2025 ?",
        excerpt: "Adoption des ERP, paiements mobiles, comptabilité cloud — un panorama des tendances qui transforment la gestion d'entreprise.",
        date: "22 avril 2025",
        readTime: "10 min",
    },
    {
        slug: "temoignage-distribution-douala",
        category: "Témoignage",
        title: "Comment une entreprise de distribution à Douala a réduit ses erreurs de stock de 80 %",
        excerpt: "Témoignage du directeur logistique de Panthere Distribution sur leur migration vers KSM et les résultats obtenus en 3 mois.",
        date: "15 avril 2025",
        readTime: "5 min",
    },
];

const CATEGORIES = ["Tous", "Comptabilité", "CRM", "Stock", "Trésorerie", "RH", "Tendances", "Témoignage"];

export default function BlogPage() {
    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="pt-20 pb-12 px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-3xl mx-auto text-center">
                    <Badge className="mb-6 bg-gray-100 text-gray-700 border-none">Blog KSM</Badge>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Conseils, guides et actualités pour les entrepreneurs africains
                    </h1>
                    <p className="text-gray-500 text-lg">
                        Comptabilité OHADA, gestion de trésorerie, RH, stock — des ressources concrètes pour mieux piloter votre entreprise.
                    </p>
                </div>
            </section>

            {/* Filtres */}
            <section className="py-6 px-6 lg:px-8 border-b border-gray-100">
                <div className="max-w-6xl mx-auto flex flex-wrap gap-2">
                    {CATEGORIES.map((c) => (
                        <button
                            key={c}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                                c === "Tous"
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </section>

            <section className="py-16 px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    {/* Featured article */}
                    <div className="mb-12 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 md:p-12">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="bg-white/20 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                                {FEATURED.tag}
                            </span>
                            <span className="text-blue-200 text-xs">{FEATURED.category}</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold mb-4 max-w-2xl leading-tight">
                            {FEATURED.title}
                        </h2>
                        <p className="text-blue-100 text-base mb-6 max-w-2xl leading-relaxed">{FEATURED.excerpt}</p>
                        <div className="flex flex-wrap items-center gap-6 text-sm text-blue-200">
                            <span className="flex items-center gap-1.5">
                                <Calendar className="h-4 w-4" /> {FEATURED.date}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Clock className="h-4 w-4" /> {FEATURED.readTime} de lecture
                            </span>
                        </div>
                        <button className="mt-6 inline-flex items-center gap-2 bg-white text-blue-600 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors">
                            Lire l'article <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>

                    {/* Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {ARTICLES.map((a) => (
                            <article key={a.slug} className="group rounded-2xl border border-gray-100 p-6 hover:border-blue-200 hover:shadow-md transition-all cursor-pointer">
                                <div className="flex items-center gap-2 mb-3">
                                    <Tag className="h-3.5 w-3.5 text-blue-500" />
                                    <span className="text-xs font-medium text-blue-600">{a.category}</span>
                                </div>
                                <h3 className="font-bold text-gray-900 leading-snug mb-3 group-hover:text-blue-600 transition-colors">
                                    {a.title}
                                </h3>
                                <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">{a.excerpt}</p>
                                <div className="flex items-center gap-4 text-xs text-gray-400 pt-3 border-t border-gray-50">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-3.5 w-3.5" /> {a.date}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock className="h-3.5 w-3.5" /> {a.readTime}
                                    </span>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <button className="border border-gray-200 hover:border-gray-300 text-gray-600 font-medium px-8 py-3 rounded-xl text-sm transition-colors inline-flex items-center gap-2">
                            Charger plus d'articles <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}

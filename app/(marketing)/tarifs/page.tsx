import type { Metadata } from "next";
import { Check, X, Zap, Building2, Globe, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
    title: "Tarifs — KSM Opérations Commerciales",
    description: "Des plans adaptés à chaque taille d'entreprise. Démarrez gratuitement, évoluez sans contrainte.",
};

const PLANS = [
    {
        name: "Starter",
        price: "Gratuit",
        period: "",
        badge: null,
        color: "gray",
        icon: Zap,
        description: "Pour découvrir KSM et gérer une activité simple.",
        cta: "Démarrer gratuitement",
        features: [
            { label: "1 organisation", ok: true },
            { label: "3 utilisateurs inclus", ok: true },
            { label: "CRM : 200 tiers", ok: true },
            { label: "Ventes & Facturation", ok: true },
            { label: "Comptabilité de base", ok: true },
            { label: "500 MB de stockage", ok: true },
            { label: "Support par email", ok: true },
            { label: "Stock multi-entrepôts", ok: false },
            { label: "RH & Paie", ok: false },
            { label: "Trésorerie avancée", ok: false },
            { label: "API & Intégrations", ok: false },
            { label: "Rapports avancés", ok: false },
        ],
    },
    {
        name: "Pro",
        price: "25 000",
        period: "FCFA / mois",
        badge: "Le plus populaire",
        color: "blue",
        icon: Building2,
        description: "Pour les PME qui grandissent et ont besoin de tout.",
        cta: "Essayer 14 jours gratuits",
        features: [
            { label: "3 organisations", ok: true },
            { label: "15 utilisateurs inclus", ok: true },
            { label: "CRM illimité", ok: true },
            { label: "Ventes & Facturation avancée", ok: true },
            { label: "Comptabilité OHADA complète", ok: true },
            { label: "10 GB de stockage", ok: true },
            { label: "Support prioritaire (chat + email)", ok: true },
            { label: "Stock multi-entrepôts", ok: true },
            { label: "RH & Paie", ok: true },
            { label: "Trésorerie avancée", ok: true },
            { label: "API & Intégrations", ok: false },
            { label: "Rapports avancés", ok: false },
        ],
    },
    {
        name: "Enterprise",
        price: "Sur devis",
        period: "",
        badge: null,
        color: "gray",
        icon: Globe,
        description: "Pour les groupes et entreprises multi-sites.",
        cta: "Demander un devis",
        features: [
            { label: "Organisations illimitées", ok: true },
            { label: "Utilisateurs illimités", ok: true },
            { label: "CRM illimité", ok: true },
            { label: "Tous les modules actifs", ok: true },
            { label: "Comptabilité multi-entité", ok: true },
            { label: "Stockage illimité", ok: true },
            { label: "Support dédié 24/5 + SLA", ok: true },
            { label: "Stock multi-entrepôts", ok: true },
            { label: "RH & Paie avancée", ok: true },
            { label: "Trésorerie avancée", ok: true },
            { label: "API & Intégrations", ok: true },
            { label: "Rapports & tableaux de bord", ok: true },
        ],
    },
];

const FAQ = [
    {
        q: "Puis-je changer de plan à tout moment ?",
        a: "Oui, vous pouvez upgrader ou downgrader à tout moment depuis les paramètres de votre compte. Le changement prend effet immédiatement.",
    },
    {
        q: "Qu'est-ce qui se passe à la fin de la période d'essai ?",
        a: "Vos données sont conservées. Vous passez automatiquement sur le plan Starter si vous ne choisissez pas de plan payant. Aucune carte n'est débitée sans votre accord.",
    },
    {
        q: "Comment sont gérées les données au Cameroun ?",
        a: "Vos données sont hébergées sur des serveurs situés en Afrique. Nous respectons la loi camerounaise sur la protection des données personnelles.",
    },
    {
        q: "Proposez-vous une formation ?",
        a: "Oui, des webinaires hebdomadaires gratuits sont disponibles pour tous les clients. Un accompagnement dédié est inclus dans l'offre Enterprise.",
    },
    {
        q: "Le plan comptable OHADA est-il vraiment intégré ?",
        a: "Oui, le SYSCOHADA révisé est préchargé nativement dans les plans Pro et Enterprise. Aucune configuration manuelle n'est nécessaire.",
    },
];

export default function TarifsPage() {
    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="pt-20 pb-16 px-6 lg:px-8 text-center bg-gradient-to-b from-blue-50 to-white">
                <div className="max-w-3xl mx-auto">
                    <Badge className="mb-6 bg-blue-100 text-blue-700 border-none">Tarifs transparents</Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Un plan pour chaque étape de votre croissance
                    </h1>
                    <p className="text-xl text-gray-500 leading-relaxed">
                        Démarrez gratuitement. Évoluez sans contrainte. Aucune surprise sur votre facture.
                    </p>
                </div>
            </section>

            {/* Plans */}
            <section className="py-16 px-6 lg:px-8">
                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 lg:gap-8">
                    {PLANS.map((plan) => {
                        const Icon = plan.icon;
                        const isPopular = !!plan.badge;
                        return (
                            <div
                                key={plan.name}
                                className={`relative rounded-2xl border p-8 flex flex-col ${
                                    isPopular
                                        ? "border-blue-500 shadow-xl shadow-blue-100 ring-2 ring-blue-500"
                                        : "border-gray-200"
                                }`}
                            >
                                {plan.badge && (
                                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                                        <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                                            {plan.badge}
                                        </span>
                                    </div>
                                )}

                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isPopular ? "bg-blue-600" : "bg-gray-100"}`}>
                                        <Icon className={`h-5 w-5 ${isPopular ? "text-white" : "text-gray-500"}`} />
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
                                </div>

                                <div className="mb-3">
                                    <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                                    {plan.period && <span className="text-gray-400 text-sm ml-1">{plan.period}</span>}
                                </div>
                                <p className="text-sm text-gray-500 mb-6 leading-relaxed">{plan.description}</p>

                                <a href="/onboarding">
                                    <button
                                        className={`w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 mb-8 transition-colors ${
                                            isPopular
                                                ? "bg-blue-600 hover:bg-blue-700 text-white"
                                                : "border border-gray-200 hover:border-gray-300 text-gray-700 hover:bg-gray-50"
                                        }`}
                                    >
                                        {plan.cta} <ArrowRight className="h-4 w-4" />
                                    </button>
                                </a>

                                <ul className="space-y-3 flex-1">
                                    {plan.features.map((f) => (
                                        <li key={f.label} className="flex items-center gap-2.5 text-sm">
                                            {f.ok ? (
                                                <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                                            ) : (
                                                <X className="h-4 w-4 text-gray-300 flex-shrink-0" />
                                            )}
                                            <span className={f.ok ? "text-gray-700" : "text-gray-400"}>{f.label}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 px-6 lg:px-8 bg-gray-50">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Questions fréquentes</h2>
                    <div className="space-y-6">
                        {FAQ.map((item) => (
                            <div key={item.q} className="bg-white rounded-2xl p-6 border border-gray-100">
                                <h3 className="font-semibold text-gray-900 mb-2">{item.q}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6 lg:px-8 bg-blue-600 text-white text-center">
                <div className="max-w-xl mx-auto">
                    <h2 className="text-3xl font-bold mb-4">Prêt à commencer ?</h2>
                    <p className="text-blue-100 mb-8">Aucune carte bancaire requise. Opérationnel en moins d'une heure.</p>
                    <a href="/onboarding">
                        <button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 rounded-xl text-base transition-colors inline-flex items-center gap-2">
                            Démarrer gratuitement <ArrowRight className="h-5 w-5" />
                        </button>
                    </a>
                </div>
            </section>
        </div>
    );
}

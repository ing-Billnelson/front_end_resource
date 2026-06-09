import type { Metadata } from "next";
import { TrendingUp, Target, Heart, Globe2, Users, Award, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
    title: "À propos — KSM Opérations Commerciales",
    description: "KSM est né d'une conviction : les entreprises africaines méritent des outils de gestion à la hauteur de leurs ambitions.",
};

const VALUES = [
    {
        icon: Target,
        title: "Pragmatisme",
        description: "Nous construisons ce que les entreprises africaines utilisent réellement, pas des usines à gaz conçues pour d'autres marchés.",
    },
    {
        icon: Heart,
        title: "Accessibilité",
        description: "Des logiciels de qualité entreprise à des prix accessibles aux PME et startups africaines.",
    },
    {
        icon: Globe2,
        title: "Ancrage local",
        description: "OHADA, CNPS, IRPP, DGI — notre conformité fiscale et sociale est native, pas une couche rajoutée après coup.",
    },
    {
        icon: Users,
        title: "Proximité",
        description: "Support en français, équipe basée en Afrique, compréhension réelle des réalités terrain.",
    },
];

const MILESTONES = [
    { year: "2020", event: "Naissance du projet — identifier les vrais besoins des PME camerounaises" },
    { year: "2021", event: "Premiers modules CRM et Facturation mis en production" },
    { year: "2022", event: "Intégration du plan comptable OHADA et du module de paie CNPS" },
    { year: "2023", event: "Lancement de la plateforme KSM complète avec 9 modules connectés" },
    { year: "2024", event: "500+ entreprises utilisatrices dans 5 pays d'Afrique centrale et de l'Ouest" },
    { year: "2025", event: "Ouverture de l'API publique et du programme partenaires" },
];

export default function AProposPage() {
    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="pt-20 pb-16 px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
                <div className="max-w-4xl mx-auto">
                    <Badge className="mb-6 bg-blue-100 text-blue-700 border-none">Notre histoire</Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                        Nous avons construit KSM parce que nous avions vécu le problème.
                    </h1>
                    <p className="text-xl text-gray-500 leading-relaxed max-w-3xl">
                        Excel pour le stock, un logiciel pour la compta, un autre pour les clients, des tableaux WhatsApp pour les commandes —
                        c'est la réalité de milliers de PME africaines. KSM est né pour y mettre fin.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section id="mission" className="py-20 px-6 lg:px-8 scroll-mt-20">
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
                            <TrendingUp className="h-8 w-8 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Notre mission</h2>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Donner aux entrepreneurs africains les mêmes outils de pilotage que les multinationales —
                            à un prix qui correspond à la réalité du marché.
                        </p>
                        <p className="text-gray-500 leading-relaxed mt-4">
                            Nous croyons que la transformation numérique des entreprises africaines ne passera pas par
                            l'adaptation de solutions conçues pour l'Europe ou les États-Unis. Elle passera par des
                            outils pensés depuis l'Afrique, pour l'Afrique.
                        </p>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-8 space-y-6">
                        {[
                            { n: "500+", label: "Entreprises utilisatrices" },
                            { n: "5", label: "Pays couverts" },
                            { n: "9", label: "Modules métier intégrés" },
                            { n: "98%", label: "Satisfaction client" },
                        ].map((s) => (
                            <div key={s.label} className="flex items-center gap-4">
                                <span className="text-3xl font-bold text-blue-600 w-20">{s.n}</span>
                                <span className="text-gray-600">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Valeurs */}
            <section className="py-20 px-6 lg:px-8 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Nos valeurs</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {VALUES.map((v) => (
                            <div key={v.title} className="bg-white rounded-2xl p-6 border border-gray-100">
                                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                                    <v.icon className="h-5 w-5 text-blue-600" />
                                </div>
                                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">{v.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-20 px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Notre parcours</h2>
                    <div className="space-y-6 relative">
                        <div className="absolute left-10 top-2 bottom-2 w-px bg-gray-200" />
                        {MILESTONES.map((m) => (
                            <div key={m.year} className="flex gap-6 items-start relative">
                                <div className="w-20 flex-shrink-0 text-right">
                                    <span className="text-sm font-bold text-blue-600">{m.year}</span>
                                </div>
                                <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 flex-shrink-0 relative z-10" />
                                <p className="text-gray-600 text-sm leading-relaxed pb-4">{m.event}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6 lg:px-8 bg-blue-600 text-white text-center">
                <div className="max-w-xl mx-auto">
                    <Award className="h-12 w-12 text-blue-200 mx-auto mb-4" />
                    <h2 className="text-3xl font-bold mb-4">Rejoignez l'aventure</h2>
                    <p className="text-blue-100 mb-8">
                        Que vous soyez chef d'entreprise, partenaire ou développeur — il y a une place pour vous dans l'écosystème KSM.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="/contact">
                            <button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-6 py-3 rounded-xl text-sm transition-colors inline-flex items-center gap-2">
                                Nous contacter <ArrowRight className="h-4 w-4" />
                            </button>
                        </a>
                        <a href="/a-propos#carrieres">
                            <button className="border border-blue-400 text-white hover:bg-blue-700 font-semibold px-6 py-3 rounded-xl text-sm transition-colors">
                                Rejoindre l'équipe
                            </button>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}

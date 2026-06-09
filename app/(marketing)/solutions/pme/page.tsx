import type { Metadata } from "next";
import { ArrowRight, CheckCircle, Zap, TrendingUp, Users, Calculator } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export const metadata: Metadata = {
    title: "KSM pour les PME & Startups — Solution de gestion tout-en-un",
    description: "Gérez votre PME ou startup africaine avec un seul outil : CRM, facturation, stock, comptabilité OHADA.",
};

export default function SolutionPMEPage() {
    return (
        <div className="bg-white">
            <section className="pt-20 pb-16 px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
                <div className="max-w-4xl mx-auto text-center">
                    <Badge className="mb-6 bg-blue-100 text-blue-700 border-none">PME & Startups</Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Partez du bon pied dès le premier jour.
                    </h1>
                    <p className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto">
                        Pour les PME qui n'ont pas de DSI mais qui veulent les mêmes outils que les grandes entreprises.
                        KSM s'adapte à votre taille et grandit avec vous.
                    </p>
                </div>
            </section>

            <section className="py-16 px-6 lg:px-8">
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { icon: Zap, title: "Opérationnel en 1 heure", desc: "Pas de consultant, pas de formation longue. Importez vos données et commencez." },
                        { icon: Users, title: "CRM intégré", desc: "Gérez clients et fournisseurs, suivez chaque échange, relancez les impayés." },
                        { icon: Calculator, title: "Comptabilité OHADA", desc: "Plan comptable préchargé, écritures automatiques, bilan en un clic." },
                        { icon: TrendingUp, title: "Tableaux de bord", desc: "Chiffre d'affaires, marge, trésorerie — visibles en temps réel depuis n'importe où." },
                        { icon: CheckCircle, title: "Facturation conforme", desc: "Factures aux normes, TVA calculée, numérotation automatique." },
                        { icon: Zap, title: "Prix accessible", desc: "Plan Starter gratuit. Plan Pro à 25 000 FCFA/mois tout compris." },
                    ].map((f) => (
                        <div key={f.title} className="rounded-2xl border border-gray-100 p-6">
                            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                                <f.icon className="h-5 w-5 text-blue-600" />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                            <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-16 px-6 lg:px-8 bg-blue-600 text-white text-center">
                <div className="max-w-xl mx-auto">
                    <h2 className="text-3xl font-bold mb-4">Commencez gratuitement</h2>
                    <p className="text-blue-100 mb-8">Aucune carte requise. Accès immédiat.</p>
                    <Link href="/onboarding" className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors">
                        Créer mon espace <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            </section>
        </div>
    );
}

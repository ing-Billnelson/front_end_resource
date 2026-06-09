"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle2, Linkedin, Twitter, Facebook } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const CONTACT_INFO = [
    {
        icon: Mail,
        label: "Email général",
        value: "contact@ksm-platform.com",
        href: "mailto:contact@ksm-platform.com",
    },
    {
        icon: Mail,
        label: "Support technique",
        value: "support@ksm-platform.com",
        href: "mailto:support@ksm-platform.com",
    },
    {
        icon: Mail,
        label: "Partenariats & ventes",
        value: "partners@ksm-platform.com",
        href: "mailto:partners@ksm-platform.com",
    },
    {
        icon: Phone,
        label: "Téléphone",
        value: "+237 690 000 000",
        href: "tel:+237690000000",
    },
    {
        icon: MapPin,
        label: "Adresse",
        value: "Akwa, Douala — Cameroun",
        href: null,
    },
    {
        icon: Clock,
        label: "Horaires support",
        value: "Lun–Ven, 8h–18h (WAT)",
        href: null,
    },
];

const TOPICS = [
    "Demande de démo",
    "Question sur les tarifs",
    "Support technique",
    "Partenariat / intégration",
    "Presse / médias",
    "Autre",
];

export default function ContactPage() {
    const [sent, setSent] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", company: "", topic: "", message: "" });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In production, wire this to an actual API endpoint
        setSent(true);
    };

    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="pt-20 pb-12 px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white text-center">
                <div className="max-w-2xl mx-auto">
                    <Badge className="mb-6 bg-gray-100 text-gray-700 border-none">Contactez-nous</Badge>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">On est là pour vous aider.</h1>
                    <p className="text-gray-500 text-lg">
                        Une question, une démo, un partenariat — notre équipe vous répond en moins de 24 h.
                    </p>
                </div>
            </section>

            <section className="py-16 px-6 lg:px-8">
                <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12">
                    {/* Left: infos */}
                    <div className="lg:col-span-2 space-y-8">
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Coordonnées</h2>
                            <div className="space-y-4">
                                {CONTACT_INFO.map((c) => (
                                    <div key={c.label} className="flex items-start gap-3">
                                        <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                                            <c.icon className="h-4 w-4 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 font-medium">{c.label}</p>
                                            {c.href ? (
                                                <a href={c.href} className="text-sm text-gray-700 hover:text-blue-600 transition-colors">
                                                    {c.value}
                                                </a>
                                            ) : (
                                                <p className="text-sm text-gray-700">{c.value}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Social */}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 mb-3">Suivez-nous</h3>
                            <div className="flex gap-3">
                                {[
                                    { href: "#", Icon: Linkedin, label: "LinkedIn" },
                                    { href: "#", Icon: Twitter, label: "Twitter" },
                                    { href: "#", Icon: Facebook, label: "Facebook" },
                                ].map(({ href, Icon, label }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        aria-label={label}
                                        className="w-9 h-9 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 flex items-center justify-center transition-colors"
                                    >
                                        <Icon className="h-4 w-4 text-gray-500" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Chat support hint */}
                        <div className="rounded-2xl bg-blue-50 border border-blue-100 p-5">
                            <div className="flex items-center gap-2 mb-2">
                                <MessageSquare className="h-4 w-4 text-blue-600" />
                                <span className="text-sm font-semibold text-blue-800">Chat en direct</span>
                            </div>
                            <p className="text-xs text-blue-700 leading-relaxed">
                                Vous êtes déjà client KSM ? Le chat support est disponible directement depuis votre tableau de bord.
                            </p>
                        </div>
                    </div>

                    {/* Right: form */}
                    <div className="lg:col-span-3">
                        {sent ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-20">
                                <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">Message envoyé !</h2>
                                <p className="text-gray-500">Notre équipe vous répondra dans les 24 heures.</p>
                                <button
                                    onClick={() => setSent(false)}
                                    className="mt-8 text-sm text-blue-600 hover:underline"
                                >
                                    Envoyer un autre message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} noValidate className="space-y-5">
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Envoyez-nous un message</h2>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Nom complet <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                            placeholder="Jean Dupont"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Email <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder="jean@entreprise.com"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Entreprise</label>
                                    <input
                                        type="text"
                                        value={form.company}
                                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                                        placeholder="Nom de votre entreprise"
                                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Sujet</label>
                                    <select
                                        value={form.topic}
                                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                                    >
                                        <option value="">Sélectionner un sujet…</option>
                                        {TOPICS.map((t) => (
                                            <option key={t} value={t}>{t}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Message <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        required
                                        rows={5}
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        placeholder="Décrivez votre demande…"
                                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
                                >
                                    Envoyer le message <Send className="h-4 w-4" />
                                </button>

                                <p className="text-xs text-gray-400 text-center">
                                    En envoyant ce formulaire, vous acceptez notre{" "}
                                    <a href="/legal/politique-confidentialite" className="text-blue-500 hover:underline">
                                        politique de confidentialité
                                    </a>.
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}

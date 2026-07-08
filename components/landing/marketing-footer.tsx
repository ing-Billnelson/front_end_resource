"use client";

import Link from "next/link";
import { TrendingUp, Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Youtube, ExternalLink } from "lucide-react";

const FOOTER_LINKS = {
    produit: {
        label: "Produit",
        links: [
            { href: "/fonctionnalites", label: "Toutes les fonctionnalités" },
            { href: "/fonctionnalites#crm", label: "CRM & Tiers" },
            { href: "/fonctionnalites#ventes", label: "Ventes & Facturation" },
            { href: "/fonctionnalites#stock", label: "Stock & Inventaire" },
            { href: "/fonctionnalites#comptabilite", label: "Comptabilité OHADA" },
            { href: "/fonctionnalites#tresorerie", label: "Trésorerie & Banque" },
            { href: "/fonctionnalites#caisse", label: "Caisse & POS" },
            { href: "/fonctionnalites#rh", label: "Ressources Humaines" },
            { href: "/tarifs", label: "Tarifs & Plans" },
        ],
    },
    solutions: {
        label: "Solutions",
        links: [
            { href: "/solutions/pme", label: "PME & Startups" },
            { href: "/solutions/commerce", label: "Commerce & Distribution" },
            { href: "/solutions/services", label: "Cabinets & Services" },
            { href: "/solutions/associations", label: "Associations & ONG" },
            { href: "/solutions/grandes-entreprises", label: "Grandes entreprises" },
            { href: "/fonctionnalites#integrations", label: "Intégrations" },
            { href: "/fonctionnalites#api", label: "API & Développeurs" },
        ],
    },
    ressources: {
        label: "Ressources",
        links: [
            { href: "/blog", label: "Blog & Actualités" },
            { href: "/support", label: "Centre d'aide" },
            { href: "/support#faq", label: "FAQ" },
            { href: "/support#docs", label: "Documentation" },
            { href: "/support#webinaires", label: "Webinaires" },
            { href: "/support#tutorials", label: "Tutoriels vidéo" },
            { href: "/support#migration", label: "Guide de migration" },
            { href: "/support#changelog", label: "Nouveautés (changelog)" },
        ],
    },
    entreprise: {
        label: "Entreprise",
        links: [
            { href: "/a-propos", label: "À propos de KSM" },
            { href: "/a-propos#equipe", label: "Notre équipe" },
            { href: "/a-propos#mission", label: "Mission & valeurs" },
            { href: "/a-propos#carrieres", label: "Carrières" },
            { href: "/a-propos#presse", label: "Espace presse" },
            { href: "/a-propos#partenaires", label: "Partenaires" },
            { href: "/contact", label: "Nous contacter" },
        ],
    },
    legal: {
        label: "Légal & Conformité",
        links: [
            { href: "/legal/conditions-utilisation", label: "Conditions d'utilisation" },
            { href: "/legal/politique-confidentialite", label: "Politique de confidentialité" },
            { href: "/legal/politique-cookies", label: "Politique cookies" },
            { href: "/legal/mentions-legales", label: "Mentions légales" },
            { href: "/legal/conformite-ohada", label: "Conformité OHADA" },
            { href: "/legal/securite", label: "Sécurité des données" },
            { href: "/contact#signaler", label: "Signaler un problème" },
        ],
    },
};

const SOCIAL_LINKS = [
    { href: "https://linkedin.com", label: "LinkedIn", Icon: Linkedin },
    { href: "https://twitter.com", label: "Twitter / X", Icon: Twitter },
    { href: "https://facebook.com", label: "Facebook", Icon: Facebook },
    { href: "https://youtube.com", label: "YouTube", Icon: Youtube },
];

const CERTIFICATIONS = [
    "Conforme OHADA",
    "Hébergement sécurisé",
    "Données en Afrique",
    "Support 24/5",
];

export function MarketingFooter() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-gray-950 text-gray-400">
            {/* Main footer grid */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6">
                    {/* Brand column */}
                    <div className="col-span-2 md:col-span-3 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2.5 mb-4">
                            <img
                                src="/branding/ksm-logo.png"
                                alt="KSM"
                                className="h-10 w-auto object-contain bg-white rounded-lg p-1"
                            />
                            <div>
                                <span className="text-base font-bold text-white leading-none">KSM</span>
                                <span className="block text-[10px] text-gray-500 leading-none mt-1">
                                    Opérations Commerciales
                                </span>
                            </div>
                        </Link>
                        <p className="text-sm text-gray-500 leading-relaxed mb-5 max-w-[200px]">
                            La plateforme de gestion tout-en-un conçue pour les entreprises africaines.
                        </p>

                        {/* Contact */}
                        <div className="space-y-2.5 mb-6">
                            <a
                                href="mailto:contact@ksm-platform.com"
                                className="flex items-center gap-2 text-sm hover:text-white transition-colors group"
                            >
                                <Mail className="h-3.5 w-3.5 text-blue-500 flex-shrink-0" />
                                <span>contact@ksm-platform.com</span>
                            </a>
                            <a
                                href="tel:+237690000000"
                                className="flex items-center gap-2 text-sm hover:text-white transition-colors"
                            >
                                <Phone className="h-3.5 w-3.5 text-blue-500 flex-shrink-0" />
                                <span>+237 690 000 000</span>
                            </a>
                            <div className="flex items-start gap-2 text-sm">
                                <MapPin className="h-3.5 w-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-500">Akwa, Douala<br />Cameroun 🇨🇲</span>
                            </div>
                        </div>

                        {/* Social */}
                        <div className="flex gap-2">
                            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                                >
                                    <Icon className="h-3.5 w-3.5 text-gray-400 hover:text-white" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.values(FOOTER_LINKS).map((col) => (
                        <div key={col.label}>
                            <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-300 mb-4">
                                {col.label}
                            </h4>
                            <ul className="space-y-2.5">
                                {col.links.map((l) => (
                                    <li key={l.href}>
                                        <Link
                                            href={l.href}
                                            className="text-sm text-gray-500 hover:text-white transition-colors leading-snug"
                                        >
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Certifications band */}
                <div className="mt-12 pt-8 border-t border-gray-800">
                    <div className="flex flex-wrap items-center gap-4 mb-8">
                        {CERTIFICATIONS.map((c) => (
                            <div
                                key={c}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-800 text-xs text-gray-500"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                                {c}
                            </div>
                        ))}
                    </div>

                    {/* Bottom bar */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-xs text-gray-600">
                            © {year} KSM Kernel Solutions. Tous droits réservés. Conçu et hébergé en Afrique.
                        </p>
                        <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-600">
                            <Link href="/legal/mentions-legales" className="hover:text-gray-400 transition-colors">
                                Mentions légales
                            </Link>
                            <Link href="/legal/conditions-utilisation" className="hover:text-gray-400 transition-colors">
                                CGU
                            </Link>
                            <Link href="/legal/politique-confidentialite" className="hover:text-gray-400 transition-colors">
                                Confidentialité
                            </Link>
                            <Link href="/legal/politique-cookies" className="hover:text-gray-400 transition-colors">
                                Cookies
                            </Link>
                            <span className="text-gray-700">Langue : Français 🇫🇷</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

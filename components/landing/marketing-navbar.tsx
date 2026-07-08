"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LoginModal } from "./login-modal";
import {
    Menu, X, TrendingUp, ChevronDown,
    Users2, ShoppingCart, Warehouse, Calculator,
    Landmark, CreditCard, UserCheck, Cpu, FolderOpen,
    BookOpen, Video, HelpCircle, FileText, Rss,
    Building2, HeartHandshake, Truck, Briefcase,
} from "lucide-react";

const PRODUCT_LINKS = [
    { href: "/fonctionnalites", label: "Toutes les fonctionnalités", icon: TrendingUp, desc: "Vue complète de tous les modules" },
    { href: "/fonctionnalites#crm", label: "Clients & Fournisseurs", icon: Users2, desc: "CRM et gestion des tiers" },
    { href: "/fonctionnalites#crm-comparatif", label: "Yowyo vs Odoo (Tiers)", icon: Users2, desc: "Comparatif gestion des tiers" },
    { href: "/fonctionnalites#ventes", label: "Ventes & Commandes", icon: ShoppingCart, desc: "Devis, bons, facturation" },
    { href: "/fonctionnalites#stock", label: "Stock & Inventaire", icon: Warehouse, desc: "Entrepôts et mouvements" },
    { href: "/fonctionnalites#comptabilite", label: "Comptabilité OHADA", icon: Calculator, desc: "Plan comptable et états financiers" },
    { href: "/fonctionnalites#tresorerie", label: "Trésorerie & Banque", icon: Landmark, desc: "Flux et rapprochements" },
    { href: "/fonctionnalites#caisse", label: "Caisse & POS", icon: CreditCard, desc: "Point de vente et encaissements" },
    { href: "/fonctionnalites#rh", label: "Ressources Humaines", icon: UserCheck, desc: "Paie, congés, employés" },
    { href: "/fonctionnalites#ressources", label: "Matériel & Équipements", icon: Cpu, desc: "Actifs et maintenance" },
    { href: "/fonctionnalites#documents", label: "Documents", icon: FolderOpen, desc: "Archivage et conformité" },
];

const SOLUTIONS_LINKS = [
    { href: "/solutions/pme", label: "PME & Startups", icon: Building2, desc: "Structure légère, croissance rapide" },
    { href: "/solutions/commerce", label: "Commerce & Distribution", icon: Truck, desc: "Stocks, commandes, livraisons" },
    { href: "/solutions/services", label: "Cabinets & Services", icon: Briefcase, desc: "Facturation, temps, clients" },
    { href: "/solutions/associations", label: "Associations & ONG", icon: HeartHandshake, desc: "Gestion simplifiée, conformité" },
];

const RESOURCES_LINKS = [
    { href: "/blog", label: "Blog", icon: Rss, desc: "Actualités et conseils métier" },
    { href: "/support", label: "Centre d'aide", icon: HelpCircle, desc: "Documentation et tutoriels" },
    { href: "/support#faq", label: "FAQ", icon: FileText, desc: "Questions fréquentes" },
    { href: "/support#webinaires", label: "Webinaires", icon: Video, desc: "Sessions de formation en ligne" },
    { href: "/support#docs", label: "Documentation API", icon: BookOpen, desc: "Intégrez KSM à vos outils" },
];

function NavDropdown({ label, links }: { label: string; links: typeof PRODUCT_LINKS }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
            <button
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition-colors py-1"
                onClick={() => setOpen(!open)}
            >
                {label}
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-100 rounded-2xl shadow-xl p-2 min-w-[260px] z-50">
                    {links.map((l) => (
                        <Link
                            key={l.href}
                            href={l.href}
                            className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
                        >
                            <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#FFE8D6] transition-colors">
                                <l.icon className="h-4 w-4 text-[#1a73e8] group-hover:text-[#F27121]" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-800 leading-none">{l.label}</p>
                                <p className="text-xs text-gray-400 mt-0.5">{l.desc}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

export function MarketingNavbar() {
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(href + "/");

    return (
        <>
            <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3">
                        <img
                            src="/branding/ksm-logo.png"
                            alt="KSM"
                            className="h-9 w-auto object-contain"
                        />
                        <div className="hidden sm:block">
                            <span className="text-base font-bold text-[#0B1F3A] leading-none">KSM</span>
                            <span className="block text-[10px] text-[#5f6368] leading-none mt-0.5">
                                Opérations Commerciales
                            </span>
                        </div>
                    </Link>

                    {/* Nav desktop */}
                    <nav className="hidden lg:flex items-center gap-7 text-sm text-gray-500">
                        <NavDropdown label="Produit" links={PRODUCT_LINKS} />
                        <NavDropdown label="Solutions" links={SOLUTIONS_LINKS} />
                        <Link
                            href="/tarifs"
                            className={`hover:text-gray-900 transition-colors ${isActive("/tarifs") ? "text-blue-600 font-medium" : ""}`}
                        >
                            Tarifs
                        </Link>
                        <NavDropdown label="Ressources" links={RESOURCES_LINKS} />
                        <Link
                            href="/a-propos"
                            className={`hover:text-gray-900 transition-colors ${isActive("/a-propos") ? "text-blue-600 font-medium" : ""}`}
                        >
                            À propos
                        </Link>
                        <Link
                            href="/contact"
                            className={`hover:text-gray-900 transition-colors ${isActive("/contact") ? "text-blue-600 font-medium" : ""}`}
                        >
                            Contact
                        </Link>
                    </nav>

                    {/* CTA */}
                    <div className="flex items-center gap-3">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsLoginOpen(true)}
                            className="hidden md:flex text-sm text-gray-600"
                        >
                            Se connecter
                        </Button>
                        <Button
                            size="sm"
                            onClick={() => setIsLoginOpen(true)}
                            className="bg-[#F27121] hover:bg-[#d95f14] text-white text-sm rounded-lg shadow-sm"
                        >
                            Essayer gratuitement
                        </Button>
                        <button
                            className="lg:hidden p-2"
                            onClick={() => setMobileOpen(!mobileOpen)}
                        >
                            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {mobileOpen && (
                    <div className="lg:hidden border-t border-gray-100 bg-white px-6 py-4 flex flex-col gap-1 text-sm text-gray-600">
                        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 py-2">Produit</p>
                        {PRODUCT_LINKS.slice(0, 5).map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                onClick={() => setMobileOpen(false)}
                                className="py-2 hover:text-blue-600 transition-colors"
                            >
                                {l.label}
                            </Link>
                        ))}
                        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 py-2 mt-2">Navigation</p>
                        {[
                            { href: "/tarifs", label: "Tarifs" },
                            { href: "/solutions/pme", label: "Solutions" },
                            { href: "/blog", label: "Blog" },
                            { href: "/support", label: "Support" },
                            { href: "/a-propos", label: "À propos" },
                            { href: "/contact", label: "Contact" },
                        ].map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                onClick={() => setMobileOpen(false)}
                                className="py-2 hover:text-blue-600 transition-colors"
                            >
                                {l.label}
                            </Link>
                        ))}
                        <div className="pt-4 border-t border-gray-100 mt-2">
                            <Button
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm"
                                onClick={() => { setMobileOpen(false); setIsLoginOpen(true); }}
                            >
                                Se connecter / S'inscrire
                            </Button>
                        </div>
                    </div>
                )}
            </header>

            <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
        </>
    );
}

"use client";

import { Check, Minus, Clock, Users2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "yes" | "partial" | "planned" | "no";

type CompareRow = {
    label: string;
    yowyo: Status;
    odoo: Status;
    detail?: string;
};

const ROWS: CompareRow[] = [
    {
        label: "Hub unifié clients, fournisseurs, prospects & commerciaux",
        yowyo: "yes",
        odoo: "partial",
        detail: "Yowyo regroupe les 4 types dans un même module Tiers ; Odoo sépare Contacts, CRM et Achats.",
    },
    {
        label: "Conversion prospect → client en un clic",
        yowyo: "yes",
        odoo: "yes",
    },
    {
        label: "Portails dédiés (client, fournisseur, commercial, prospect)",
        yowyo: "yes",
        odoo: "partial",
        detail: "Odoo propose un portail générique à configurer ; Yowyo shippe 4 espaces métier.",
    },
    {
        label: "Comptes bancaires multiples par tiers",
        yowyo: "yes",
        odoo: "yes",
    },
    {
        label: "Génération automatique du compte comptable OHADA",
        yowyo: "yes",
        odoo: "partial",
        detail: "Plan OHADA natif dans Yowyo ; Odoo passe par un module de localisation.",
    },
    {
        label: "Relances & planification de suivi",
        yowyo: "yes",
        odoo: "yes",
    },
    {
        label: "Lien employé interne ↔ client (tiers interne)",
        yowyo: "yes",
        odoo: "partial",
    },
    {
        label: "Vue pipeline Kanban des prospects",
        yowyo: "planned",
        odoo: "yes",
    },
    {
        label: "Smart buttons (factures, commandes, paiements sur la fiche)",
        yowyo: "planned",
        odoo: "yes",
    },
    {
        label: "Chatter / fil d'activité collaboratif",
        yowyo: "planned",
        odoo: "yes",
    },
    {
        label: "Import & export CSV / Excel en masse",
        yowyo: "planned",
        odoo: "yes",
    },
    {
        label: "Ventes, stock & comptabilité connectés au tiers",
        yowyo: "yes",
        odoo: "yes",
        detail: "Monolithe intégré chez Yowyo ; Odoo via modules couplés.",
    },
    {
        label: "Conçu pour le contexte OHADA & Afrique centrale",
        yowyo: "yes",
        odoo: "partial",
    },
    {
        label: "Coût par utilisateur prévisible",
        yowyo: "yes",
        odoo: "partial",
        detail: "Odoo Community gratuite mais modules & hébergement s'additionnent ; Enterprise au seat.",
    },
];

const STATUS_CONFIG: Record<
    Status,
    { icon: typeof Check; label: string; className: string }
> = {
    yes: { icon: Check, label: "Inclus", className: "text-green-600 bg-green-50" },
    partial: { icon: Minus, label: "Partiel", className: "text-amber-600 bg-amber-50" },
    planned: { icon: Clock, label: "Bientôt", className: "text-blue-600 bg-blue-50" },
    no: { icon: Minus, label: "Non", className: "text-gray-400 bg-gray-100" },
};

function StatusBadge({ status }: { status: Status }) {
    const cfg = STATUS_CONFIG[status];
    const Icon = cfg.icon;
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
                cfg.className,
            )}
        >
            <Icon className="h-3 w-3" />
            <span className="hidden sm:inline">{cfg.label}</span>
        </span>
    );
}

type TiersOdooComparisonProps = {
    variant?: "full" | "compact";
    className?: string;
    id?: string;
};

export function TiersOdooComparison({
    variant = "full",
    className,
    id = "comparatif-tiers",
}: TiersOdooComparisonProps) {
    const rows = variant === "compact" ? ROWS.slice(0, 8) : ROWS;

    return (
        <section
            id={id}
            className={cn(
                variant === "full"
                    ? "py-20 px-6 lg:px-8 bg-gradient-to-b from-blue-50/80 to-white"
                    : "rounded-2xl border border-blue-100 bg-blue-50/40 p-6 md:p-8",
                className,
            )}
        >
            <div className={variant === "full" ? "max-w-5xl mx-auto" : undefined}>
                <div className="flex items-start gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
                        <Users2 className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-1">
                            Gestion des tiers
                        </p>
                        <h2
                            className={cn(
                                "font-bold text-gray-900",
                                variant === "full" ? "text-3xl md:text-4xl" : "text-xl md:text-2xl",
                            )}
                        >
                            Yowyo vs Odoo
                        </h2>
                    </div>
                </div>

                <p
                    className={cn(
                        "text-gray-500 leading-relaxed",
                        variant === "full" ? "text-lg mb-10 max-w-3xl" : "text-sm mb-6",
                    )}
                >
                    Vous hésitez entre Odoo Contacts/CRM et une solution pensée pour vos clients,
                    fournisseurs et prospects en Afrique ? Voici comment Yowyo se positionne sur la
                    gestion des tiers — sans ressaisie entre la relation commerciale et la compta OHADA.
                </p>

                <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                    <table className="w-full min-w-[640px] text-sm">
                        <thead>
                            <tr className="border-b border-gray-100 bg-gray-50/80">
                                <th className="text-left py-4 px-4 md:px-6 font-semibold text-gray-700 w-[44%]">
                                    Fonctionnalité
                                </th>
                                <th className="text-center py-4 px-3 font-bold text-blue-700 w-[28%]">
                                    Yowyo
                                </th>
                                <th className="text-center py-4 px-3 font-semibold text-gray-500 w-[28%]">
                                    Odoo 17
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, i) => (
                                <tr
                                    key={row.label}
                                    className={cn(
                                        "border-b border-gray-50 last:border-0",
                                        i % 2 === 0 ? "bg-white" : "bg-gray-50/40",
                                    )}
                                    title={row.detail}
                                >
                                    <td className="py-3.5 px-4 md:px-6 text-gray-700 leading-snug">
                                        {row.label}
                                        {row.detail && variant === "full" && (
                                            <span className="block text-xs text-gray-400 mt-1 font-normal">
                                                {row.detail}
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-3.5 px-3 text-center">
                                        <StatusBadge status={row.yowyo} />
                                    </td>
                                    <td className="py-3.5 px-3 text-center">
                                        <StatusBadge status={row.odoo} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {variant === "full" && (
                    <div className="mt-8 grid md:grid-cols-2 gap-4">
                        <div className="rounded-xl border border-blue-100 bg-white p-5">
                            <h3 className="font-semibold text-gray-900 mb-2">Pourquoi choisir Yowyo ?</h3>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="flex gap-2">
                                    <Check className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                                    Un seul répertoire pour clients, fournisseurs, prospects et commerciaux
                                </li>
                                <li className="flex gap-2">
                                    <Check className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                                    OHADA, comptes tiers et facturation dans le même flux
                                </li>
                                <li className="flex gap-2">
                                    <Check className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                                    Portails natifs pour vos partenaires commerciaux
                                </li>
                            </ul>
                        </div>
                        <div className="rounded-xl border border-gray-200 bg-white p-5">
                            <h3 className="font-semibold text-gray-900 mb-2">Odoo reste pertinent si…</h3>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="flex gap-2">
                                    <Minus className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                                    Vous avez déjà une stack Odoo mature avec des modules custom
                                </li>
                                <li className="flex gap-2">
                                    <Minus className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                                    Le pipeline Kanban CRM avancé est votre usage principal
                                </li>
                                <li className="flex gap-2">
                                    <Minus className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                                    Vous migrez depuis Odoo — nous proposons un accompagnement dédié
                                </li>
                            </ul>
                        </div>
                    </div>
                )}

                {variant === "compact" && (
                    <p className="mt-4 text-xs text-gray-500">
                        <Clock className="h-3 w-3 inline mr-1 text-blue-500" />
                        « Bientôt » = fonctionnalités en cours sur la roadmap tiers (Kanban, chatter, import).
                    </p>
                )}
            </div>
        </section>
    );
}

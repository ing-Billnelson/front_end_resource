export type PortalTierType = "client" | "fournisseur" | "commercial" | "prospect"

export type PortalTab =
    | "dashboard"
    | "factures"
    | "paiements"
    | "devis"
    | "bons_livraison"
    | "activities"
    | "profile"
    | "banks"
    | "documents"
    | "security"

/** Backend ROLE_TIER_* suffix → route portail */
export const PORTAL_ROUTE_BY_BACKEND_TYPE: Record<string, string> = {
    customer: "/portal/client",
    supplier: "/portal/fournisseur",
    agent: "/portal/commercial",
    sales_agent: "/portal/commercial",
    prospect: "/portal/prospect",
}

/** Route portail → types backend autorisés en session */
export const BACKEND_TYPE_BY_PORTAL_TIER: Record<PortalTierType, string[]> = {
    client: ["customer"],
    fournisseur: ["supplier"],
    commercial: ["agent", "sales_agent"],
    prospect: ["prospect"],
}

export const PORTAL_TAB_LABELS: Record<PortalTab, string> = {
    dashboard: "Tableau de bord",
    factures: "Factures",
    paiements: "Paiements",
    devis: "Devis",
    bons_livraison: "Bons de livraison",
    activities: "Activités CRM",
    profile: "Mon profil",
    banks: "Comptes bancaires",
    documents: "Documents",
    security: "Sécurité",
}

/** Onglets disponibles par type de tiers — alignés sur les fiches /tiers/[id] */
export const PORTAL_TABS_BY_TIER: Record<PortalTierType, PortalTab[]> = {
    client: [
        "dashboard",
        "factures",
        "paiements",
        "devis",
        "bons_livraison",
        "activities",
        "profile",
        "banks",
        "documents",
        "security",
    ],
    fournisseur: [
        "dashboard",
        "factures",
        "paiements",
        "activities",
        "profile",
        "banks",
        "documents",
        "security",
    ],
    commercial: [
        "dashboard",
        "activities",
        "profile",
        "banks",
        "documents",
        "security",
    ],
    prospect: [
        "dashboard",
        "devis",
        "activities",
        "profile",
        "banks",
        "documents",
        "security",
    ],
}

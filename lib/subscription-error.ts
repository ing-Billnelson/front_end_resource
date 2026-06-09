/**
 * Détection et formatage des erreurs d'abonnement aux services de la plateforme.
 * Le backend renvoie ORGANIZATION_SERVICE_NOT_SUBSCRIBED quand une organisation
 * tente d'utiliser un service auquel elle n'est pas abonnée.
 */

export interface PlatformService {
    code: string;
    label: string;
    description: string;
    icon: string;
}

// Backend service codes (these are the exact strings the backend API accepts).
// COMMERCIAL is the backend code for the CRM/tiers module (not "CRM").
export const PLATFORM_SERVICES: Record<string, PlatformService> = {
    COMMERCIAL: { code: 'COMMERCIAL', label: 'CRM / Tiers',        description: 'Gestion clients, fournisseurs et prospects', icon: 'Users' },
    SALES:      { code: 'SALES',      label: 'Ventes',              description: 'Commandes, devis et facturation',            icon: 'ShoppingCart' },
    HRM:        { code: 'HRM',        label: 'Ressources Humaines', description: 'Employés, congés et paie',                   icon: 'UserCog' },
    INVENTORY:  { code: 'INVENTORY',  label: 'Stocks',              description: 'Inventaires, entrepôts et mouvements',       icon: 'Package' },
    ACCOUNTING: { code: 'ACCOUNTING', label: 'Comptabilité',        description: 'Comptabilité OHADA et états financiers',     icon: 'BookOpen' },
    TREASURY:   { code: 'TREASURY',   label: 'Trésorerie',          description: 'Flux de trésorerie et rapprochements',       icon: 'Banknote' },
    CASHIER:    { code: 'CASHIER',    label: 'Caisse',              description: 'Point de vente et encaissements',            icon: 'Receipt' },
    DOCUMENTS:  { code: 'DOCUMENTS',  label: 'Documents',           description: 'Gestion documentaire',                      icon: 'FolderOpen' },
};

// Patterns de messages backend → code service (backend service codes)
const MSG_PATTERNS: Array<{ pattern: RegExp; code: string }> = [
    { pattern: /commercial|crm|tiers|customer|client|supplier|fournisseur/i, code: 'COMMERCIAL' },
    { pattern: /sales|ventes?|facturation|invoice|order|commande/i,          code: 'SALES' },
    { pattern: /hrm|human.resource|employ|employee|payroll|paie|conge/i,      code: 'HRM' },
    { pattern: /inventory|stock|warehouse|entrepot|mouvement/i,              code: 'INVENTORY' },
    { pattern: /accounting|comptab|ohada|journal|ledger/i,                   code: 'ACCOUNTING' },
    { pattern: /treasury|tresor/i,                                           code: 'TREASURY' },
    { pattern: /cashier|caisse|pos|encaissement/i,                           code: 'CASHIER' },
    { pattern: /document/i,                                                  code: 'DOCUMENTS' },
];

const SUBSCRIPTION_ERROR_CODES = new Set([
    'ORGANIZATION_SERVICE_NOT_SUBSCRIBED',
    'SERVICE_NOT_SUBSCRIBED',
    'SERVICE_SUBSCRIPTION_REQUIRED',
    'ORGANIZATION_CONTEXT_REQUIRED',
]);

export interface SubscriptionErrorInfo {
    isSubscriptionError: boolean;
    service: PlatformService | null;
    rawMessage: string;
}

export function parseSubscriptionError(error: any): SubscriptionErrorInfo {
    const errorCode: string = error?.errorCode ?? error?.code ?? '';
    const message: string = error?.message ?? error?.body?.message ?? String(error ?? '');

    const isSubscriptionError =
        SUBSCRIPTION_ERROR_CODES.has(errorCode) ||
        /not subscribed|non abonn|service.*requis|subscription.*required/i.test(message);

    if (!isSubscriptionError) return { isSubscriptionError: false, service: null, rawMessage: message };

    // Tenter d'identifier le service à partir du message
    for (const { pattern, code } of MSG_PATTERNS) {
        if (pattern.test(message) || pattern.test(errorCode)) {
            return { isSubscriptionError: true, service: PLATFORM_SERVICES[code] ?? null, rawMessage: message };
        }
    }

    return { isSubscriptionError: true, service: null, rawMessage: message };
}

import { API_PREFIX, clientAuthHeaders, proxyAssetUrl } from '@/lib/api-config';
import { unwrap } from '@/lib/api-envelope';

// ─── Auth ────────────────────────────────────────────────────────────────────

export interface PortalUser {
    id?: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    organizationId?: string;
    roles?: string[];
    phoneNumber?: string;
    profilePictureUrl?: string;
}

export interface PortalAuthResponse {
    token: string;
    tenantId?: string;
    user?: PortalUser;
    tierProfile?: PortalProfile;
    tierId?: string;
    tierType?: string;
    name?: string;
    email?: string;
    organizationId?: string;
}

// ─── Profile (ThirdParty) ─────────────────────────────────────────────────────

export interface PortalProfile {
    id: string;
    tenantId?: string;
    agencyId?: string;
    code?: string;
    name: string;
    shortName?: string;
    description?: string;
    accountingAccount?: string;
    bankAccountNumber?: string;
    taxNumber?: string;
    tradeRegistryNumber?: string;
    vatNumber?: string;
    nui?: string;
    type?: string;
    businessSector?: string;
    companySize?: string;
    email?: string;
    phoneNumber?: string;
    website?: string;
    fax?: string;
    contact?: string;
    preferredChannel?: string;
    logoUrl?: string;
    logoUri?: string;
    logoId?: string;
    notes?: string;
    segment?: string;
    formeJuridique?: string;
    address?: string;
    addressComplement?: string;
    postalCode?: string;
    city?: string;
    country?: string;
    active?: boolean;
    internal?: boolean;
    linkedMemberId?: string;
    linkedOrganizationId?: string;
    createdAt?: string;
    updatedAt?: string;
}

// ─── Dashboard sub-stats ──────────────────────────────────────────────────────

export interface CustomerStats {
    segment?: string;
    ohadaType?: string;
    vatSubject?: boolean;
    retailSale?: boolean;
    wholesale?: boolean;
    superWholesale?: boolean;
    semiWholesale?: boolean;
}

export interface SupplierStats {
    paymentMode?: string;
    mainProductType?: string;
    deliveryLeadTime?: string;
    certification?: string;
}

export interface ProspectStats {
    conversionProbability?: number;
    potential?: string;
    source?: string;
    converted?: boolean;
}

export interface AgentStats {
    agentType?: string;
    coveredZones?: string;
    specializations?: string;
    commissionRate?: number;
    contractStartDate?: string;
    contractEndDate?: string;
}

export interface InvoiceSummary {
    totalCount?: number;
    pendingCount?: number;
    overdueCount?: number;
    totalOutstandingAmount?: number;
    currency?: string;
    totalAmount?: number;
    paidAmount?: number;
    outstandingAmount?: number;
}

export interface StockSummary {
    productCount?: number;
    lowStockAlertCount?: number;
    totalStockValue?: number;
    currency?: string;
}

export interface PortalDashboard {
    tierId?: string;
    tierName?: string;
    role?: string;
    active?: boolean;
    memberSince?: string;
    lastUpdated?: string;
    organizationName?: string;
    organizationLogoUrl?: string;
    profileCompletenessPercent?: number;
    hasEmail?: boolean;
    hasPhoneNumber?: boolean;
    hasAddress?: boolean;
    hasBankAccount?: boolean;
    hasAccountingAccount?: boolean;
    hasLogoUrl?: boolean;
    bankAccountCount?: number;
    documentCount?: number;
    pendingCrmActionsCount?: number;
    customerStats?: CustomerStats;
    supplierStats?: SupplierStats;
    prospectStats?: ProspectStats;
    agentStats?: AgentStats;
    invoiceSummary?: InvoiceSummary;
    stockSummary?: StockSummary;
    profile?: PortalProfile;
    totalInvoices?: number;
    totalPayments?: number;
    outstandingBalance?: number;
    pendingActions?: number;
    totalDocuments?: number;
}

export interface PortalBankAccount {
    id: string;
    thirdPartyId?: string;
    bankName?: string;
    label?: string;
    iban?: string;
    swiftBic?: string;
    currency?: string;
    primary?: boolean;
    createdAt?: string;
    updatedAt?: string;
    accountNumber?: string;
    bic?: string;
}

export type PortalDocumentType =
    | 'REGISTRE_COMMERCE' | 'STATUTS' | 'CARTE_CONTRIBUABLE'
    | 'POUVOIR_SIGNATAIRE' | 'CONTRAT' | 'BILAN_FINANCIER'
    | 'IDENTIFICATION' | 'AUTRE';

export interface PortalDocument {
    id: string;
    tierId?: string;
    documentType?: PortalDocumentType;
    label?: string;
    storedFileId?: string;
    verificationStatus?: 'PENDING' | 'ACCEPTED' | 'REJECTED';
    file?: {
        id?: string;
        publicUrl?: string;
        fileName?: string;
        contentType?: string;
        size?: number;
        createdAt?: string;
        analysisStatus?: 'PENDING' | 'ACCEPTED' | 'REJECTED';
    };
    uploadedBy?: string;
    uploadedAt: string;
    fileName?: string;
    fileType?: string;
    fileSize?: number;
    category?: string;
    publicUrl?: string;
}

export interface PortalActivity {
    id: string;
    organizationId?: string;
    entityId?: string;
    entityType?: string;
    type: string;
    title: string;
    content?: string;
    scheduledDate?: string;
    status?: 'PENDING' | 'DONE' | 'CANCELLED';
    effect?: string;
    notificationMethod?: string;
    assignedUserId?: string;
    createdAt?: string;
    completedAt?: string;
    date?: string;
}

const TIER_ROLE_TO_ENTITY: Record<string, string> = {
    customer: 'CUSTOMER',
    supplier: 'SUPPLIER',
    agent: 'SALES_AGENT',
    sales_agent: 'SALES_AGENT',
    prospect: 'PROSPECT',
};

function mapThirdPartyToProfile(raw: Record<string, any>): PortalProfile {
    const logoUri = raw.logoUri ?? raw.logoUrl;
    return {
        id: raw.id ?? '',
        tenantId: raw.tenantId,
        agencyId: raw.agencyId,
        code: raw.code ?? raw.referenceCode,
        name: raw.name ?? raw.displayName ?? '',
        shortName: raw.shortName ?? raw.acronym,
        description: raw.description ?? raw.longName,
        email: raw.email,
        phoneNumber: raw.phoneNumber ?? raw.phone,
        website: raw.website,
        fax: raw.fax,
        contact: raw.contact,
        preferredChannel: raw.preferredChannel,
        logoUrl: logoUri,
        logoUri,
        logoId: raw.logoId,
        notes: raw.notes,
        segment: raw.segment,
        formeJuridique: raw.legalForm ?? raw.formeJuridique,
        address: raw.address,
        addressComplement: raw.addressComplement ?? raw.complement,
        postalCode: raw.postalCode,
        city: raw.city,
        country: raw.country,
        taxNumber: raw.taxNumber,
        tradeRegistryNumber: raw.tradeRegistrationNumber ?? raw.tradeRegistryNumber,
        vatNumber: raw.vatNumber,
        nui: raw.uniqueIdentificationNumber ?? raw.nui,
        businessSector: raw.businessSector,
        companySize: raw.companySize,
        active: raw.active ?? raw.enabled,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
    };
}

function tierTypeFromRoles(roles: string[] = []): string {
    const tierRole = roles.find((r) => /TIER_(CUSTOMER|SUPPLIER|PROSPECT|AGENT|SALES_AGENT)/i.test(r));
    if (!tierRole) return '';
    const match = tierRole.match(/TIER_(CUSTOMER|SUPPLIER|PROSPECT|AGENT|SALES_AGENT)/i);
    if (!match) return '';
    const raw = match[1].toLowerCase();
    return raw === 'agent' ? 'sales_agent' : raw;
}

// ─── HTTP helper ──────────────────────────────────────────────────────────────

const portalRequest = async <T>(
    endpoint: string,
    method: string = 'GET',
    body?: any,
    portalToken?: string,
    extraHeaders?: Record<string, string>,
): Promise<T> => {
    const token = portalToken ?? (typeof window !== 'undefined' ? localStorage.getItem('portalToken') : null);
    const tenantId = typeof window !== 'undefined' ? localStorage.getItem('portalTenantId') : null;

    const config: RequestInit = {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...clientAuthHeaders(),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
            ...extraHeaders,
        },
        ...(body ? { body: JSON.stringify(body) } : {}),
    };

    const response = await fetch(proxyAssetUrl(endpoint), config);
    if (!response.ok) {
        let msg = `Erreur ${response.status}`;
        try {
            const err = await response.json();
            msg = err.message || err.errorCode || msg;
        } catch { /* ignore */ }
        throw new Error(msg);
    }
    if (response.status === 204) return {} as T;
    const json = await response.json();
    return unwrap<T>(json);
};

// ─── Service ──────────────────────────────────────────────────────────────────

export class PortalService {
    /**
     * Connexion portail tiers via le flux auth standard (discover → select-context).
     */
    static async login(
        email: string,
        password: string,
        options?: { organizationId?: string; tenantId?: string },
    ): Promise<PortalAuthResponse> {
        const extraHeaders: Record<string, string> = {};
        if (options?.tenantId) {
            extraHeaders['X-Tenant-Id'] = options.tenantId;
        }

        const discoverRes = await fetch(`${API_PREFIX}/auth/discover-contexts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...clientAuthHeaders(), ...extraHeaders },
            body: JSON.stringify({ principal: email, password }),
        });
        if (discoverRes.status === 401) throw new Error('Email ou mot de passe invalide.');
        if (!discoverRes.ok) {
            let msg = 'Erreur de connexion portail.';
            try { const e = await discoverRes.json(); msg = e.message || e.errorCode || msg; } catch { /* ignore */ }
            throw new Error(msg);
        }
        const discovered = unwrap<{ selectionToken: string; contexts: any[] }>(await discoverRes.json());
        const selectionToken = discovered.selectionToken;
        const contexts = (discovered.contexts ?? []).map((ctx: any) => ({
            contextId: ctx.contextId,
            tenantId: ctx.tenantId,
            organizationId: ctx.organizations?.[0]?.organizationId,
        }));
        if (contexts.length === 0) {
            throw new Error('Aucun accès portail disponible pour ce compte.');
        }

        const preferredOrg = options?.organizationId;
        const option = preferredOrg
            ? contexts.find(c => c.organizationId === preferredOrg) ?? contexts[0]
            : contexts.length === 1 ? contexts[0] : contexts[0];
        const selectRes = await fetch(`${API_PREFIX}/auth/select-context`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...clientAuthHeaders(), ...extraHeaders },
            body: JSON.stringify({
                selectionToken,
                contextId: option.contextId,
                organizationId: preferredOrg ?? option.organizationId,
            }),
        });

        if (!selectRes.ok) {
            let msg = 'Erreur lors de la connexion portail.';
            try { const e = await selectRes.json(); msg = e.message || e.errorCode || msg; } catch { /* ignore */ }
            throw new Error(msg);
        }

        const contextual = unwrap<{ selectedOrganizationId?: string; session?: any }>(await selectRes.json());
        const session = contextual?.session ?? contextual;
        const token: string = session?.accessToken ?? session?.sessionToken ?? '';
        if (!token) throw new Error('Session portail invalide (token absent).');

        const tenantId: string | undefined = session?.tenantId ?? option.tenantId;
        const roles: string[] = session?.authorities ?? [];
        const tierTypeCode = tierTypeFromRoles(roles);

        const tierRoles = roles.filter((r) => /TIER_(CUSTOMER|SUPPLIER|PROSPECT|AGENT|SALES_AGENT)/i.test(r));
        if (tierRoles.length === 0) {
            throw new Error('Ce compte n\'est pas un accès portail tiers.');
        }

        if (tenantId && typeof window !== 'undefined') {
            localStorage.setItem('portalTenantId', tenantId);
        }

        let tierProfile: PortalProfile | undefined;
        try {
            tierProfile = await PortalService.getProfile(token);
        } catch {
            tierProfile = undefined;
        }

        const name =
            tierProfile?.name ||
            [session?.firstName, session?.lastName].filter(Boolean).join(' ') ||
            '';

        return {
            token,
            tenantId,
            user: {
                id: session?.id,
                email: session?.email ?? email,
                firstName: session?.firstName,
                lastName: session?.lastName,
                roles,
            },
            tierProfile,
            tierId: tierProfile?.id,
            tierType: tierTypeCode,
            name,
            email: session?.email ?? email,
            organizationId: contextual?.selectedOrganizationId ?? option.organizationId,
        };
    }

    static async getProfile(token: string): Promise<PortalProfile> {
        const raw = await portalRequest<Record<string, any>>('/api/v1/portal/me', 'GET', undefined, token);
        return mapThirdPartyToProfile(raw);
    }

    static async updateProfile(token: string, data: Partial<PortalProfile>): Promise<PortalProfile> {
        const payload: Record<string, unknown> = {};
        const editableKeys: (keyof PortalProfile)[] = [
            'phoneNumber', 'website', 'preferredChannel', 'notes',
            'address', 'addressComplement', 'postalCode', 'city', 'country',
            'logoId', 'logoUri', 'logoUrl',
        ];
        for (const key of editableKeys) {
            if (data[key] !== undefined) payload[key] = data[key];
        }
        const raw = await portalRequest<Record<string, any>>('/api/v1/portal/me', 'PATCH', payload, token);
        return mapThirdPartyToProfile(raw);
    }

    static async getDashboard(token: string): Promise<PortalDashboard> {
        return portalRequest<PortalDashboard>('/api/v1/portal/dashboard', 'GET', undefined, token);
    }

    static async getBankAccounts(token: string): Promise<PortalBankAccount[]> {
        const result = await portalRequest<PortalBankAccount[] | { content?: PortalBankAccount[] }>(
            '/api/v1/portal/bank-accounts',
            'GET',
            undefined,
            token,
        );
        return Array.isArray(result) ? result : (result?.content ?? []);
    }

    static async getDocuments(token: string, tierId?: string): Promise<PortalDocument[]> {
        const id = tierId ?? (typeof window !== 'undefined' ? localStorage.getItem('portalTierId') : null);
        if (!id) return [];
        try {
            const docs = await portalRequest<PortalDocument[]>(
                `/api/v1/tiers/${id}/documents`,
                'GET',
                undefined,
                token,
            );
            return Array.isArray(docs) ? docs : [];
        } catch {
            return [];
        }
    }

    static async getActivities(token: string, tierId?: string, tierType?: string): Promise<PortalActivity[]> {
        const id = tierId ?? (typeof window !== 'undefined' ? localStorage.getItem('portalTierId') : null);
        const typeCode = tierType ?? (typeof window !== 'undefined' ? localStorage.getItem('portalTierType') : null);
        if (!id || !typeCode) return [];

        const entityType = TIER_ROLE_TO_ENTITY[typeCode.toLowerCase()];
        if (!entityType) return [];

        try {
            const acts = await portalRequest<PortalActivity[]>(
                `/api/v1/actions?entityId=${encodeURIComponent(id)}&entityType=${encodeURIComponent(entityType)}`,
                'GET',
                undefined,
                token,
            );
            return Array.isArray(acts) ? acts : [];
        } catch {
            return [];
        }
    }

    static async changePassword(token: string, currentPassword: string, newPassword: string): Promise<void> {
        await portalRequest<void>(
            '/api/v1/portal/change-password',
            'POST',
            { currentPassword, newPassword },
            token,
        );
    }

    static async getOrgInfo(token: string): Promise<{ name?: string; logoUrl?: string }> {
        const dash = await PortalService.getDashboard(token).catch(() => null);
        if (dash?.organizationName || dash?.organizationLogoUrl) {
            return { name: dash.organizationName, logoUrl: dash.organizationLogoUrl };
        }
        return {};
    }

    /** Branding organisation pour la page de connexion portail (endpoint public). */
    static async getPublicOrgBranding(
        tenantId: string,
        organizationId: string,
    ): Promise<{ name?: string; logoUrl?: string }> {
        const params = new URLSearchParams({ tenantId });
        const res = await fetch(
            proxyAssetUrl(`/api/public/organizations/${encodeURIComponent(organizationId)}/branding?${params}`),
            {
                headers: {
                    ...clientAuthHeaders(),
                    'X-Tenant-Id': tenantId,
                },
            },
        );
        if (!res.ok) return {};
        const json = await res.json();
        const data = json?.data ?? json;
        return {
            name: data?.name,
            logoUrl: data?.logoUrl ?? data?.logoUri,
        };
    }
}

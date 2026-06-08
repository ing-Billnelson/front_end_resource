import { getStoredToken } from '@/lib/stores/auth.store';
import { API_BASE_URL, clientAuthHeaders } from '@/lib/api';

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
    // New format (API v2)
    user?: PortalUser;
    tierProfile?: PortalProfile;
    // Legacy format (kept for backward compat)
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
    notes?: string;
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
    // legacy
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

// ─── Dashboard (TierPortalStatistics) ────────────────────────────────────────

export interface PortalDashboard {
    tierId?: string;
    tierName?: string;
    role?: string;
    active?: boolean;
    memberSince?: string;
    lastUpdated?: string;
    // Organisation (si inclus dans la réponse backend)
    organizationName?: string;
    organizationLogoUrl?: string;
    // Profile completeness
    profileCompletenessPercent?: number;
    hasEmail?: boolean;
    hasPhoneNumber?: boolean;
    hasAddress?: boolean;
    hasBankAccount?: boolean;
    hasAccountingAccount?: boolean;
    hasLogoUrl?: boolean;
    // Counts
    bankAccountCount?: number;
    documentCount?: number;
    pendingCrmActionsCount?: number;
    // Type-specific stats
    customerStats?: CustomerStats;
    supplierStats?: SupplierStats;
    prospectStats?: ProspectStats;
    agentStats?: AgentStats;
    // Module summaries
    invoiceSummary?: InvoiceSummary;
    stockSummary?: StockSummary;
    // Legacy
    profile?: PortalProfile;
    totalInvoices?: number;
    totalPayments?: number;
    outstandingBalance?: number;
    pendingActions?: number;
    totalDocuments?: number;
}

// ─── Bank Account ─────────────────────────────────────────────────────────────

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
    // legacy
    accountNumber?: string;
    bic?: string;
}

// ─── Document ─────────────────────────────────────────────────────────────────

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
    file?: {
        id?: string;
        publicUrl?: string;
        fileName?: string;
        contentType?: string;
        size?: number;
        createdAt?: string;
    };
    uploadedBy?: string;
    uploadedAt: string;
    // legacy
    fileName?: string;
    fileType?: string;
    fileSize?: number;
    category?: string;
    publicUrl?: string;
}

// ─── Activity (CrmAction) ─────────────────────────────────────────────────────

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
    // legacy
    date?: string;
}

// ─── HTTP helper ──────────────────────────────────────────────────────────────

const portalRequest = async <T>(
    endpoint: string,
    method: string = 'GET',
    body?: any,
    portalToken?: string,
): Promise<T> => {
    const token = portalToken || getStoredToken();
    const config: RequestInit = {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...clientAuthHeaders(),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        ...(body ? { body: JSON.stringify(body) } : {}),
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    if (!response.ok) {
        let msg = `Erreur ${response.status}`;
        try {
            const err = await response.json();
            msg = err.message || msg;
        } catch { /* ignore */ }
        throw new Error(msg);
    }
    if (response.status === 204) return {} as T;
    return response.json();
};

// ─── Service ──────────────────────────────────────────────────────────────────

export class PortalService {
    static async login(email: string, password: string): Promise<PortalAuthResponse> {
        return portalRequest<PortalAuthResponse>('/api/v1/auth/portal-login', 'POST', { email, password });
    }

    static async getProfile(token: string): Promise<PortalProfile> {
        return portalRequest<PortalProfile>('/api/v1/portail/moi', 'GET', undefined, token);
    }

    static async updateProfile(token: string, data: Partial<PortalProfile>): Promise<PortalProfile> {
        return portalRequest<PortalProfile>('/api/v1/portail/moi', 'PATCH', data, token);
    }

    static async getDashboard(token: string): Promise<PortalDashboard> {
        return portalRequest<PortalDashboard>('/api/v1/portail/tableau-de-bord', 'GET', undefined, token);
    }

    static async getBankAccounts(token: string): Promise<PortalBankAccount[]> {
        return portalRequest<PortalBankAccount[]>('/api/v1/portail/comptes-bancaires', 'GET', undefined, token);
    }

    static async getDocuments(token: string): Promise<PortalDocument[]> {
        return portalRequest<PortalDocument[]>('/api/v1/portail/documents', 'GET', undefined, token);
    }

    static async getActivities(token: string): Promise<PortalActivity[]> {
        return portalRequest<PortalActivity[]>('/api/v1/portail/activites', 'GET', undefined, token);
    }

    static async changePassword(token: string, currentPassword: string, newPassword: string): Promise<void> {
        return portalRequest<void>('/api/v1/portail/changer-mot-de-passe', 'POST', { currentPassword, newPassword }, token);
    }

    static async getOrgInfo(token: string): Promise<{ name?: string; logoUrl?: string }> {
        return portalRequest<{ name?: string; logoUrl?: string }>('/api/v1/portail/organisation', 'GET', undefined, token);
    }
}

import { Client, Product, Supplier } from "@/types/core";
import { LoginData, RegisterData } from "@/types/personnel";
import { Invoice, Order, OrderJournalEntry } from "@/types/sales";
import { GeneralOptions, FiscalYear } from "@/types/settings";
import { Warehouse, StockMovement, Inventory, WarehouseTransfer, ProductTransformation } from "@/types/stock";
import { useAuthStore, getAuthToken, getStoredTenantId, getStoredOrganizationId, AuthUser } from "@/lib/stores/auth.store";
import {
    API_BASE_URL,
    API_PREFIX,
    ACCOUNTING_API_URL,
    FACTURATION_API_URL,
    BANKING_API_URL,
    AUTH_CLIENT_ID,
    AUTH_CLIENT_KEY,
    clientAuthHeaders,
    proxyAssetUrl,
    BFF_PROXY_BASE,
} from "@/lib/api-config";
export {
    API_BASE_URL,
    API_PREFIX,
    ACCOUNTING_API_URL,
    FACTURATION_API_URL,
    BANKING_API_URL,
    AUTH_CLIENT_ID,
    AUTH_CLIENT_KEY,
    clientAuthHeaders,
    proxyAssetUrl,
    BFF_PROXY_BASE,
} from "@/lib/api-config";
export type { ForgotPasswordResult, MfaChallenge, PasswordResetContextOption, SignUpContextOption } from '@/lib/auth/auth-flow';
export { confirmLoginMfa, discoverSignUpContexts, forgotPasswordFlow, probeLoginMfa } from '@/lib/auth/auth-flow';
import { unwrap } from "@/lib/api-envelope";
import { discoverSignUpContexts } from "@/lib/auth/auth-flow";

const buildHeaders = (extra?: Record<string, string>): Record<string, string> => {
    const token = getAuthToken();
    const tenantId = useAuthStore.getState().tenantId ?? getStoredTenantId();
    const organizationId = useAuthStore.getState().organizationId ?? getStoredOrganizationId();
    return {
        'Content-Type': 'application/json',
        ...clientAuthHeaders(),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
        ...(organizationId ? { 'X-Organization-Id': organizationId } : {}),
        ...extra,
    };
};

const apiRequest = async <T>(
    endpoint: string,
    method: string = 'GET',
    body?: any,
    extraHeaders?: Record<string, string>
): Promise<T> => {
    const config: RequestInit = {
        method,
        headers: buildHeaders(extraHeaders),
    };

    if (body) {
        config.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_PREFIX}${endpoint}`, config);

    if (!response.ok) {
        let errorInfo;
        try {
            errorInfo = await response.json();
        } catch {
            errorInfo = { message: `Erreur API: ${response.status} ${response.statusText}` };
        }
        throw new Error(errorInfo.message || errorInfo.errorCode || `Erreur API: ${method} ${endpoint}`);
    }

    if (method === 'DELETE' || response.status === 204) {
        return {} as T;
    }

    const responseBody = await response.json();
    return unwrap<T>(responseBody);
};

const safeFetchList = async <T>(endpoint: string): Promise<T[]> => {
    try {
        return await apiRequest<T[]>(endpoint);
    } catch (error) {
        console.warn(`[Offline Fallback] API indisponible pour ${endpoint}. Renvoi d'une liste vide.`);
        return [];
    }
};

/**
 * Self-service registration.
 *
 * The backend exposes two paths:
 *   - POST /api/auth/register : admin-only (creates a user inside the caller's tenant)
 *   - POST /api/auth/sign-up  : public, but requires a sign-up selection token obtained
 *                               from /api/auth/discover-sign-up-contexts (organization code).
 *
 * We attempt the public sign-up flow when an organization code is provided; otherwise we
 * fall back to the register endpoint (which will only succeed for an authenticated admin).
 */
export const registerUser = async (data: RegisterData & {
    organizationCode?: string;
    firstName?: string;
    lastName?: string;
    username?: string;
    phoneNumber?: string;
    accountType?: string;
    businessType?: string;
    onboardingData?: Record<string, any>;
    acceptTerms?: boolean;
    acceptPrivacy?: boolean;
    acceptMarketing?: boolean | 'yes' | 'no';
}): Promise<Record<string, any>> => {
    if (!data.accountType) throw new Error('Le type de compte est requis.');
    if (!data.businessType) throw new Error("Le type d'activité est requis.");

    const marketingOptIn =
        data.acceptMarketing === true ||
        data.acceptMarketing === 'yes';

    const body: Record<string, any> = {
        firstName: (data as any).firstName,
        lastName: (data as any).lastName,
        email: data.email,
        password: data.password,
        accountType: data.accountType,
        businessType: data.businessType,
        onboardingData: {
            tradeName: (data as any).company,
            acceptTerms: data.acceptTerms === true,
            acceptPrivacy: data.acceptPrivacy === true,
            acceptMarketing: marketingOptIn,
            ...(data.onboardingData ?? {}),
        },
    };
    if ((data as any).username) body.username = (data as any).username;
    if ((data as any).phoneNumber) body.phoneNumber = (data as any).phoneNumber;

    if (data.organizationCode?.trim()) {
        const discovered = await discoverSignUpContexts(data.organizationCode.trim());
        const ctx = discovered.contexts[0];
        body.tenantId = ctx.tenantId;
        body.signUpSelectionToken = discovered.selectionToken;
        body.contextId = ctx.contextId;
    }

    const response = await fetch(`${API_PREFIX}/auth/sign-up`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...clientAuthHeaders() },
        body: JSON.stringify(body),
    });

    if (response.status === 409) throw new Error('Cet email est déjà utilisé.');
    if (!response.ok) {
        let msg = "Une erreur s'est produite lors de l'inscription.";
        try { const e = await response.json(); msg = e.message || e.errorCode || msg; } catch { /* ignore */ }
        throw new Error(msg);
    }

    const rawBody = await response.json();
    const apiMessage: string | undefined = rawBody?.message;
    let rawSession = unwrap<Record<string, any>>(rawBody);

    // KSM sign-up may return { selectionToken, contexts[] } instead of a session directly.
    // In that case, complete the select-context step (same as loginUser does) to get a full
    // session that includes tenantId — without this, X-Tenant-Id is never set.
    const selectionToken: string | undefined = rawSession?.selectionToken;
    const signUpContexts: any[] = rawSession?.contexts ?? [];
    if (selectionToken && signUpContexts.length > 0) {
        const ctx = signUpContexts[0];
        const ctxTenantId: string | undefined = ctx?.tenantId;
        const ctxOrgId: string | undefined = ctx?.organizations?.[0]?.organizationId;
        try {
            const selectRes = await fetch(`${API_PREFIX}/auth/select-context`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', ...clientAuthHeaders() },
                body: JSON.stringify({ selectionToken, contextId: ctx.contextId, organizationId: ctxOrgId }),
            });
            if (selectRes.ok) {
                const contextual = unwrap<Record<string, any>>(await selectRes.json());
                const selected = contextual?.session ?? contextual;
                // Merge: prefer contextual session but keep ctxTenantId as fallback
                rawSession = {
                    ...selected,
                    tenantId: selected?.tenantId ?? ctxTenantId,
                    organizationId: contextual?.selectedOrganizationId ?? ctxOrgId ?? selected?.organizations?.[0]?.organizationId,
                };
            }
        } catch {
            // Non-fatal — will fall back to whatever rawSession has
        }
    }

    const session = rawSession;

    if (isEmailVerificationRequired(session)) {
        return {
            status: 'EMAIL_VERIFICATION_REQUIRED',
            email: session?.email ?? data.email,
            emailVerified: false,
            _requiresEmailVerification: true,
            _apiMessage: apiMessage,
        };
    }

    // Store session immediately so the user doesn't have to re-login after sign-up.
    const accessToken: string = session?.accessToken ?? session?.sessionToken ?? '';
    // tenantId can come from: session directly, or from contexts[0].tenantId (sign-up flow)
    const tenantId: string | undefined =
        session?.tenantId ?? signUpContexts?.[0]?.tenantId ?? undefined;
    const actorId: string | undefined = session?.actorId;
    if (accessToken) {
        const user: AuthUser = {
            id: session?.id ?? '',
            email: session?.email ?? data.email,
            firstName: (data as any).firstName ?? session?.firstName,
            lastName: (data as any).lastName ?? session?.lastName,
            organizationId: session?.organizationId ?? session?.organizations?.[0]?.organizationId,
            businessActorId: actorId,
            roles: session?.authorities ?? [],
            plan: session?.plan ?? 'FREE_TIER',
            onboardingStatus: session?.onboardingStatus ?? 'IN_PROGRESS',
            onboardingStep: session?.onboardingStep,
            pendingOrgName: (data as any).company ?? undefined,
        };
        useAuthStore.getState().setAuth(accessToken, user, tenantId);
    }

    return { ...session, _apiMessage: apiMessage };
};

export type EmailVerificationIssue = {
    deliveryMode?: string;
    challengeTokenPreview?: string;
    expiresInSeconds?: number;
};

/** True when the backend created the account but requires email confirmation before a session. */
export const isEmailVerificationRequired = (session: Record<string, any>): boolean =>
    session?.status === 'EMAIL_VERIFICATION_REQUIRED' ||
    session?._requiresEmailVerification === true ||
    (session?.emailVerified === false &&
        !session?.accessToken &&
        !session?.sessionToken &&
        session?.status !== undefined);

/**
 * Resolves tenantId via discover-contexts without opening a session.
 * Needed for email-verification/resend which requires X-Tenant-Id.
 */
export const resolveTenantForPrincipal = async (
    email: string,
    password: string,
): Promise<string | undefined> => {
    try {
        const { options } = await discoverLoginContexts({ email, password });
        return options[0]?.tenantId;
    } catch {
        return undefined;
    }
};

/** Sends (or re-sends) the email verification message for an unauthenticated user. */
export const resendEmailVerification = async (
    principal: string,
    tenantId?: string,
): Promise<EmailVerificationIssue> => {
    const response = await fetch(`${API_PREFIX}/auth/email-verification/resend`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...clientAuthHeaders(),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
        },
        body: JSON.stringify({ principal }),
    });

    if (!response.ok) {
        let msg = "Impossible d'envoyer l'email de vérification.";
        try { const e = await response.json(); msg = e.message || e.errorCode || msg; } catch { /* ignore */ }
        throw new Error(msg);
    }

    return unwrap<EmailVerificationIssue>(await response.json());
};

/** Confirms the email address using the token from the verification email. */
export const confirmEmailVerification = async (
    verificationToken: string,
): Promise<Record<string, any>> => {
    const response = await fetch(`${API_PREFIX}/auth/email-verification/confirm`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...clientAuthHeaders() },
        body: JSON.stringify({ verificationToken: verificationToken.trim() }),
    });

    if (!response.ok) {
        let msg = 'Lien ou code de vérification invalide ou expiré.';
        try { const e = await response.json(); msg = e.message || e.errorCode || msg; } catch { /* ignore */ }
        throw new Error(msg);
    }

    return unwrap<Record<string, any>>(await response.json());
};

/**
 * Opens a session after email confirmation (discover-contexts → select-context).
 * Throws `ORG_SELECTION_REQUIRED` when the user must pick an organization.
 */
export const loginAfterEmailVerification = async (
    email: string,
    password: string,
): Promise<AuthUser> => {
    const { selectionToken, options } = await discoverLoginContexts({ email, password });
    if (options.length > 1) {
        throw new Error('ORG_SELECTION_REQUIRED');
    }
    return completeLoginWithContext(selectionToken, options[0], email);
};

type DiscoveredContext = {
    contextId?: string;
    tenantId?: string;
    organizations?: Array<{
        organizationId?: string;
        organizationCode?: string;
        shortName?: string;
        longName?: string;
        displayName?: string;
        legalName?: string;
    }>;
};

export type LoginOrgOption = {
    contextId: string;
    tenantId?: string;
    organizationId?: string;
    label: string;
    subtitle?: string;
};

export type DiscoverLoginResult = {
    selectionToken: string;
    options: LoginOrgOption[];
};

function flattenLoginOptions(contexts: DiscoveredContext[]): LoginOrgOption[] {
    const options: LoginOrgOption[] = [];
    for (const ctx of contexts) {
        if (!ctx.contextId) continue;
        const orgs = ctx.organizations ?? [];
        if (orgs.length === 0) {
            options.push({
                contextId: ctx.contextId,
                tenantId: ctx.tenantId,
                label: "Accès personnel",
                subtitle: ctx.tenantId ? `Espace ${ctx.tenantId.slice(0, 8)}…` : undefined,
            });
            continue;
        }
        for (const org of orgs) {
            if (!org.organizationId) continue;
            options.push({
                contextId: ctx.contextId,
                tenantId: ctx.tenantId,
                organizationId: org.organizationId,
                label:
                    org.displayName ??
                    org.longName ??
                    org.legalName ??
                    org.shortName ??
                    org.organizationCode ??
                    org.organizationId,
                subtitle: org.organizationCode ?? undefined,
            });
        }
    }
    return options;
}

const mapLoginSession = (session: any, fallbackEmail?: string): { token: string; tenantId?: string; user: AuthUser; organizationId?: string } => {
    const token: string = session?.accessToken ?? session?.sessionToken ?? '';
    const tenantId: string | undefined = session?.tenantId ?? undefined;
    // organizationId must NOT be confused with tenantId — only use org-specific fields
    const organizationId: string | undefined =
        session?.organizations?.[0]?.organizationId ?? undefined;
    const user: AuthUser = {
        id: session?.id ?? '',
        email: session?.email ?? fallbackEmail ?? '',
        firstName: session?.firstName,
        lastName: session?.lastName,
        organizationId,
        businessActorId: session?.actorId,
        roles: session?.authorities ?? [],
        plan: session?.plan ?? 'FREE_TIER',
        onboardingStatus: session?.onboardingStatus ?? 'NOT_STARTED',
        onboardingStep: session?.onboardingStep,
        active: session?.status ? session.status === 'ACTIVE' : undefined,
    };
    return { token, tenantId, user, organizationId };
};

/**
 * Step 1 of login: discover available tenant/org contexts for the given credentials.
 */
export const discoverLoginContexts = async (data: LoginData): Promise<DiscoverLoginResult> => {
    const principal = (data as any).principal ?? data.email;

    const discoverRes = await fetch(`${API_PREFIX}/auth/discover-contexts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...clientAuthHeaders() },
        body: JSON.stringify({ principal, password: data.password }),
    });

    if (discoverRes.status === 401) throw new Error('Email ou mot de passe invalide.');
    if (!discoverRes.ok) {
        let msg = 'Erreur de connexion.';
        try { const e = await discoverRes.json(); msg = e.message || e.errorCode || msg; } catch { /* ignore */ }
        throw new Error(msg);
    }

    const discovered = unwrap<{ selectionToken?: string; contexts?: DiscoveredContext[] }>(await discoverRes.json());
    const selectionToken = discovered?.selectionToken;
    const options = flattenLoginOptions(discovered?.contexts ?? []);
    if (!selectionToken || options.length === 0) {
        throw new Error("Aucun contexte d'accès disponible pour ce compte.");
    }

    return { selectionToken, options };
};

/**
 * Step 2 of login: select a context (and optionally an organization) and store the session.
 */
export const completeLoginWithContext = async (
    selectionToken: string,
    option: Pick<LoginOrgOption, 'contextId' | 'organizationId' | 'tenantId'>,
    fallbackEmail?: string,
): Promise<AuthUser> => {
    const selectRes = await fetch(`${API_PREFIX}/auth/select-context`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...clientAuthHeaders() },
        body: JSON.stringify({
            selectionToken,
            contextId: option.contextId,
            organizationId: option.organizationId,
        }),
    });

    if (!selectRes.ok) {
        let msg = 'Erreur lors de la sélection du contexte.';
        try { const e = await selectRes.json(); msg = e.message || e.errorCode || msg; } catch { /* ignore */ }
        throw new Error(msg);
    }

    const contextual = unwrap<{ selectedOrganizationId?: string; session?: any }>(await selectRes.json());
    const session = contextual?.session ?? contextual;
    const mapped = mapLoginSession(session, fallbackEmail);
    const resolvedTenantId = mapped.tenantId || option.tenantId;
    const resolvedOrg = contextual?.selectedOrganizationId ?? option.organizationId ?? mapped.organizationId;

    useAuthStore.getState().setAuth(mapped.token, { ...mapped.user, organizationId: resolvedOrg }, resolvedTenantId);
    if (resolvedOrg) {
        useAuthStore.getState().setOrganizationId(resolvedOrg);
    } else {
        const { resolveOrganizationId } = await import("@/lib/auth/resolve-org");
        await resolveOrganizationId();
    }

    return { ...mapped.user, organizationId: resolvedOrg };
};

/**
 * Login when exactly one org/context is available (auto-select).
 * Throws `ORG_SELECTION_REQUIRED` when the user must pick an organization.
 */
export const loginUser = async (data: LoginData): Promise<AuthUser> => {
    const principal = (data as any).principal ?? data.email;
    const { selectionToken, options } = await discoverLoginContexts(data);
    if (options.length > 1) {
        throw new Error('ORG_SELECTION_REQUIRED');
    }
    return completeLoginWithContext(selectionToken, options[0], principal);
};

export const getClients = (query?: string): Promise<Client[]> => safeFetchList<Client>(`/clients${query ? `?q=${query}` : ''}`);
export const createClient = (data: Omit<Client, 'id'>): Promise<Client> => apiRequest<Client>("/clients", 'POST', data);
export const updateClient = (id: string, data: Partial<Client>): Promise<Client> => apiRequest<Client>(`/clients/${id}`, 'PATCH', data);
export const deleteClient = (id: string): Promise<void> => apiRequest<void>(`/clients/${id}`, 'DELETE');

export const getProducts = (query?: string): Promise<Product[]> => safeFetchList<Product>(`/products${query ? `?q=${query}` : ''}`);
export const createProduct = (data: Omit<Product, 'id'>): Promise<Product> => apiRequest<Product>("/products", 'POST', data);
export const updateProduct = (id: string, data: Partial<Product>): Promise<Product> => apiRequest<Product>(`/products/${id}`, 'PATCH', data);
export const deleteProduct = (id: string): Promise<void> => apiRequest<void>(`/products/${id}`, 'DELETE');

export const getInvoices = async (): Promise<Invoice[]> => {
    const invoices = await safeFetchList<Invoice>("/invoices");
    return invoices.map(invoice => ({ ...invoice, orderDate: new Date(invoice.orderDate), dueDate: new Date(invoice.dueDate) }));
};

export const getOrderJournal = async (): Promise<OrderJournalEntry[]> => {
    const journal = await safeFetchList<OrderJournalEntry>("/orderJournal");
    return journal.map(entry => ({ ...entry, orderDate: new Date(entry.orderDate) }));
};
export const updateOrderJournalEntry = (id: string, data: Partial<OrderJournalEntry>): Promise<OrderJournalEntry> => apiRequest<OrderJournalEntry>(`/orderJournal/${id}`, 'PATCH', data);
export const deleteOrderJournalEntry = (id: string): Promise<void> => apiRequest<void>(`/orderJournal/${id}`, 'DELETE');

export const getOrders = async (): Promise<Order[]> => {
    const orders = await safeFetchList<Order>("/orders");
    return orders.map(order => ({ ...order, orderDate: new Date(order.orderDate) }));
};
export const createOrder = (data: Omit<Order, 'id'>): Promise<Order> => apiRequest<Order>("/orders", 'POST', data);
export const updateOrder = (id: string, data: Partial<Order>): Promise<Order> => apiRequest<Order>(`/orders/${id}`, 'PATCH', data);

export const getWarehouses = (): Promise<Warehouse[]> => safeFetchList<Warehouse>('/warehouses');
export const getStockMovements = (): Promise<StockMovement[]> => safeFetchList<StockMovement>('/stockMovements');
export const createStockMovement = (data: Omit<StockMovement, 'id'>): Promise<StockMovement> => apiRequest<StockMovement>('/stockMovements', 'POST', data);

export const getWarehouseTransfers = (): Promise<WarehouseTransfer[]> => safeFetchList<WarehouseTransfer>('/warehouseTransfers');
export const createWarehouseTransfer = (data: Omit<WarehouseTransfer, 'id'>): Promise<WarehouseTransfer> => apiRequest<WarehouseTransfer>('/warehouseTransfers', 'POST', data);

export const getProductTransformations = (): Promise<ProductTransformation[]> => safeFetchList<ProductTransformation>('/productTransformations');
export const createProductTransformation = (data: Omit<ProductTransformation, 'id'>): Promise<ProductTransformation> => apiRequest<ProductTransformation>('/productTransformations', 'POST', data);

export const getInventories = (): Promise<Inventory[]> => safeFetchList<Inventory>('/inventories');
export const createInventory = (data: Omit<Inventory, 'id'>): Promise<Inventory> => apiRequest<Inventory>('/inventories', 'POST', data);
export const updateInventory = (id: string, data: Partial<Inventory>): Promise<Inventory> => apiRequest<Inventory>(`/inventories/${id}`, 'PATCH', data);
export const deleteInventory = (id: string): Promise<void> => apiRequest<void>(`/inventories/${id}`, 'DELETE');


export const getSuppliers = (query?: string): Promise<Supplier[]> => safeFetchList<Supplier>(`/suppliers${query ? `?q=${query}` : ''}`);
export const createSupplier = (data: Omit<Supplier, 'id'>): Promise<Supplier> => apiRequest<Supplier>("/suppliers", 'POST', data);
export const updateSupplier = (id: string, data: Partial<Supplier>): Promise<Supplier> => apiRequest<Supplier>(`/suppliers/${id}`, 'PATCH', data);
export const deleteSupplier = (id: string): Promise<void> => apiRequest<void>(`/suppliers/${id}`, 'DELETE');

// General options -> general-options-controller (global app/business settings).
// ─── COMPTABILITÉ ────────────────────────────────────────────────────────────

export const getAccountingDashboard = (): Promise<any> =>
    apiRequest<any>('/accounting-service/dashboard');

// Écritures / entries
export const getAccountingEntries = (params?: string): Promise<any[]> =>
    safeFetchList<any>(`/accounting-service/entries${params ? `?${params}` : ''}`);
export const createAccountingEntry = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/entries', 'POST', data);
export const updateAccountingEntry = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/accounting-service/entries/${id}`, 'PUT', data);
export const validateAccountingEntry = (id: string): Promise<any> =>
    apiRequest<any>(`/accounting-service/entries/${id}/validate`, 'POST');
export const cancelAccountingEntry = (id: string): Promise<any> =>
    apiRequest<any>(`/accounting-service/entries/${id}/cancel`, 'PUT');
export const searchAccountingEntries = (params: string): Promise<any[]> =>
    safeFetchList<any>(`/accounting-service/entries/search?${params}`);
export const getNonValidatedEntries = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/entries/non-validated');
export const generateAccountingEntry = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/entries/generate', 'POST', data);

// Brouillons / draft entries
export const getDraftEntries = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/draft-entries');
export const createDraftEntry = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/draft-entries', 'POST', data);
export const postDraftEntry = (id: string): Promise<any> =>
    apiRequest<any>(`/accounting-service/draft-entries/${id}/post`, 'POST');
export const validateBrouillard = (id: string): Promise<any> =>
    apiRequest<any>(`/accounting-service/brouillards/${id}/validate`, 'POST');
export const rejectBrouillard = (id: string): Promise<any> =>
    apiRequest<any>(`/accounting-service/brouillards/${id}/reject`, 'POST');
export const uploadBrouillards = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/brouillards/upload', 'POST', data);

// Plan comptable / accounts
export const getAccountingAccounts = (params?: string): Promise<any[]> =>
    safeFetchList<any>(`/accounting-service/accounts${params ? `?${params}` : ''}`);
export const createAccountingAccount = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/accounts', 'POST', data);
export const updateAccountingAccount = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/accounting-service/accounts/${id}`, 'PUT', data);
export const deleteAccountingAccount = (id: string): Promise<void> =>
    apiRequest<void>(`/accounting-service/accounts/${id}`, 'DELETE');
export const generateAccountingAccounts = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/accounts/generate', 'POST', data);
export const searchAccountingAccounts = (q: string): Promise<any[]> =>
    safeFetchList<any>(`/accounting-service/accounts/search?q=${q}`);
export const getAccountsByType = (type: string): Promise<any[]> =>
    safeFetchList<any>(`/accounting-service/accounts/type/${type}`);

// Plan comptable OHADA (comptes)
export const getPlanComptable = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/plan-comptable');
export const createPlanComptableAccount = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/plan-comptable', 'POST', data);
export const initOhadaPlan = (): Promise<any> =>
    apiRequest<any>('/accounting-service/plan-comptable/admin/init-ohada', 'POST');

// Journaux
export const getAccountingJournals = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/journals');
export const createAccountingJournal = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/journals', 'POST', data);
export const updateAccountingJournal = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/accounting-service/journals/${id}`, 'PUT', data);
export const deleteAccountingJournal = (id: string): Promise<void> =>
    apiRequest<void>(`/accounting-service/journals/${id}`, 'DELETE');

// Devises / currencies
export const getAccountingCurrencies = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/currencies');
export const createAccountingCurrency = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/currencies', 'POST', data);
export const getExchangeRates = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/exchange-rates');
export const createExchangeRate = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/exchange-rates', 'POST', data);

// Taxes
export const getAccountingTaxes = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/taxes');
export const createAccountingTax = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/taxes', 'POST', data);
export const updateAccountingTax = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/accounting-service/taxes/${id}`, 'PUT', data);

// Paramètres comptables
export const getAccountingSettings = (): Promise<any> =>
    apiRequest<any>('/accounting-service/settings');
export const updateAccountingSettings = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/settings', 'PUT', data);

// Factures comptables
export const getAccountingInvoices = (): Promise<any[]> =>
    safeFetchList<any>('/accounting/invoices');
export const createAccountingInvoice = (data: any): Promise<any> =>
    apiRequest<any>('/accounting/invoices', 'POST', data);
export const validateAccountingInvoice = (id: string): Promise<any> =>
    apiRequest<any>(`/accounting/invoices/${id}/validate`, 'POST');
export const postAccountingInvoice = (id: string): Promise<any> =>
    apiRequest<any>(`/accounting/invoices/${id}/post`, 'POST');
export const deleteAccountingInvoice = (id: string): Promise<void> =>
    apiRequest<void>(`/accounting/invoices/${id}`, 'DELETE');
export const createInvoiceFromOrder = (orderId: string): Promise<any> =>
    apiRequest<any>(`/accounting/invoices/from-orders/${orderId}`, 'POST');
export const uploadAccountingInvoice = (data: any): Promise<any> =>
    apiRequest<any>('/accounting/invoices/upload', 'POST', data);
export const createSaleInvoice = (data: any): Promise<any> =>
    apiRequest<any>('/accounting/invoices/sale', 'POST', data);
export const createPurchaseInvoice = (data: any): Promise<any> =>
    apiRequest<any>('/accounting/invoices/purchase', 'POST', data);

// Invoice accounting & uploads
export const getInvoiceAccountings = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/invoice-accounting');
export const createInvoiceAccounting = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/invoice-accounting', 'POST', data);
export const getInvoiceUploads = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/invoice-uploads');
export const createInvoiceUpload = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/invoice-uploads', 'POST', data);

// Postings spécialisés
export const getCashRegisterPostings = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/cash-register-postings');
export const createCashRegisterPosting = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/cash-register-postings', 'POST', data);
export const getBankStatementPostings = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/bank-statement-postings');
export const createBankStatementPosting = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/bank-statement-postings', 'POST', data);
export const getStockMovementPostings = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/stock-movement-postings');
export const createStockMovementPosting = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/stock-movement-postings', 'POST', data);
export const getBankReconciliations = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/bank-reconciliations');
export const createBankReconciliation = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/bank-reconciliations', 'POST', data);

// Lettrage / pointage
export const getLetterings = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/letterings');
export const createLettering = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/letterings', 'POST', data);
export const getPointings = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/pointings');
export const createPointing = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/pointings', 'POST', data);

// Opérations
export const getAccountingOperations = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/operations');
export const createAccountingOperation = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/operations', 'POST', data);

// Immobilisations
export const getFixedAssets = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/immobilisations');
export const createFixedAsset = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/immobilisations', 'POST', data);
export const generateFixedAssetSchedule = (id: string): Promise<any> =>
    apiRequest<any>(`/accounting-service/immobilisations/${id}/generate-schedule`, 'POST');
export const postDepreciation = (): Promise<any> =>
    apiRequest<any>('/accounting-service/immobilisations/post-depreciation', 'POST');

// Déclarations fiscales
export const getTaxDeclarations = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/tax-declarations');
export const createTaxDeclaration = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/tax-declarations', 'POST', data);
export const generateTaxDeclaration = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/tax-declarations/generate', 'POST', data);

// Exercices & Périodes
export const getAccountingPeriods = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/periodes');
export const createAccountingPeriod = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/periodes', 'POST', data);
export const closeAccountingPeriod = (id: string): Promise<any> =>
    apiRequest<any>(`/accounting-service/periodes/${id}/close`, 'PUT');
export const closeAccountingFiscalYear = (id: string): Promise<any> =>
    apiRequest<any>(`/accounting-service/exercices/${id}/close`, 'POST');
export const getAccountingFiscalYears = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/exercices');
export const createAccountingFiscalYear = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/exercices', 'POST', data);

// Clôtures
export const getClosingRuns = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/closing-runs');
export const createClosingRun = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/closing-runs', 'POST', data);
export const completeClosingRun = (id: string): Promise<any> =>
    apiRequest<any>(`/accounting-service/closing-runs/${id}/complete`, 'POST');
export const getClosingPreview = (): Promise<any> =>
    apiRequest<any>('/accounting-service/workflows/closing/preview');

// Rapports financiers
export const getAccountingBalance = (): Promise<any> =>
    apiRequest<any>('/accounting-service/rapport/balance');
export const getAccountingBilan = (): Promise<any> =>
    apiRequest<any>('/accounting-service/rapport/bilan');
export const getAccountingCompteResultat = (): Promise<any> =>
    apiRequest<any>('/accounting-service/rapport/compte-resultat');
export const getAccountingGrandLivre = (): Promise<any> =>
    apiRequest<any>('/accounting-service/rapport/grand-livre');

// Open items
export const getOpenReceivables = (): Promise<any[]> =>
    safeFetchList<any>('/accounting/open-items/receivables');
export const getOpenPayables = (): Promise<any[]> =>
    safeFetchList<any>('/accounting/open-items/payables');

// Référence data comptable
export const getAccountingReferenceData = (): Promise<any> =>
    apiRequest<any>('/accounting-service/reference-data/organizations/my');

// Audit comptable
export const getAccountingAudit = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/audit');
export const searchAccountingAudit = (params: string): Promise<any[]> =>
    safeFetchList<any>(`/accounting-service/audit/search?${params}`);

// Pièces jointes comptables
export const getAccountingAttachments = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/attachments');
export const uploadAccountingAttachment = (data: any): Promise<any> =>
    apiRequest<any>('/accounting-service/attachments/upload', 'POST', data);

// Notifications comptables
export const getAccountingNotifications = (): Promise<any[]> =>
    safeFetchList<any>('/accounting-service/notifications/unread');
export const acknowledgeAccountingNotification = (id: string): Promise<any> =>
    apiRequest<any>(`/accounting-service/notifications/${id}/acknowledge`, 'POST');

// ─── TRÉSORERIE ───────────────────────────────────────────────────────────────

export const getTreasuryBankAccounts = (): Promise<any[]> =>
    safeFetchList<any>('/treasury/bank-accounts');
export const createTreasuryBankAccount = (data: any): Promise<any> =>
    apiRequest<any>('/treasury/bank-accounts', 'POST', data);
export const getTreasuryBankAccountTransactions = (bankAccountId: string): Promise<any[]> =>
    safeFetchList<any>(`/treasury/bank-accounts/${bankAccountId}/transactions`);

export const getTreasuryStatements = (): Promise<any[]> =>
    safeFetchList<any>('/treasury/statements');
export const createTreasuryStatement = (data: any): Promise<any> =>
    apiRequest<any>('/treasury/statements', 'POST', data);
export const importTreasuryStatement = (data: any): Promise<any> =>
    apiRequest<any>('/treasury/statements/import', 'POST', data);

export const getTreasuryTransactions = (): Promise<any[]> =>
    safeFetchList<any>('/treasury/transactions');
export const createTreasuryTransaction = (data: any): Promise<any> =>
    apiRequest<any>('/treasury/transactions', 'POST', data);

export const getTreasuryReconciliations = (): Promise<any[]> =>
    safeFetchList<any>('/treasury/bank-accounts/reconciliations');
export const autoReconcile = (bankAccountId: string): Promise<any> =>
    apiRequest<any>(`/treasury/reconciliations/auto/${bankAccountId}`, 'POST');
export const manualReconcile = (data: any): Promise<any> =>
    apiRequest<any>('/treasury/reconciliations/manual', 'POST', data);
export const closeTreasuryReconciliation = (id: string): Promise<any> =>
    apiRequest<any>(`/treasury/bank-accounts/reconciliations/${id}/close`, 'POST');

export const createTreasuryCheck = (data: any): Promise<any> =>
    apiRequest<any>('/treasury/bank-accounts/checks', 'POST', data);
export const clearTreasuryCheck = (id: string): Promise<any> =>
    apiRequest<any>(`/treasury/bank-accounts/checks/${id}/clear`, 'POST');
export const depositCheck = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/banking/checks/${id}/deposit`, 'POST', data);

export const createInvoiceSettlement = (data: any): Promise<any> =>
    apiRequest<any>('/treasury/bank-accounts/invoice-settlements', 'POST', data);

// Référentiel bancaire
export const getBanks = (): Promise<any[]> =>
    safeFetchList<any>('/banks');
export const createBank = (data: any): Promise<any> =>
    apiRequest<any>('/banks', 'POST', data);
export const updateBank = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/banks/${id}`, 'PUT', data);
export const deleteBank = (id: string): Promise<void> =>
    apiRequest<void>(`/banks/${id}`, 'DELETE');

export const getTransactionTypes = (): Promise<any[]> =>
    safeFetchList<any>('/transaction-types');
export const createTransactionType = (data: any): Promise<any> =>
    apiRequest<any>('/transaction-types', 'POST', data);

export const getStatementLines = (): Promise<any[]> =>
    safeFetchList<any>('/statement-lines');
export const getStatementLinesByStatement = (statementId: string): Promise<any[]> =>
    safeFetchList<any>(`/statement-lines/statement/${statementId}`);

export const getAuditLogs = (): Promise<any[]> =>
    safeFetchList<any>('/audit-logs');
export const getTodayAuditLogs = (): Promise<any[]> =>
    safeFetchList<any>('/audit-logs/today');

// ─── CAISSE ───────────────────────────────────────────────────────────────────

export const getCashierSessions = (): Promise<any[]> =>
    safeFetchList<any>('/cashier/sessions');
export const createCashierSession = (data: any): Promise<any> =>
    apiRequest<any>('/sessions', 'POST', data);
export const closeCashierSession = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/sessions/${id}/close`, 'POST', data);
export const lockCashierSession = (id: string): Promise<any> =>
    apiRequest<any>(`/sessions/${id}/lock`, 'POST');

export const getCashierBills = (): Promise<any[]> =>
    safeFetchList<any>('/cashier/bills');
export const createCashierBill = (data: any): Promise<any> =>
    apiRequest<any>('/bills', 'POST', data);
export const payCashierBill = (data: any): Promise<any> =>
    apiRequest<any>('/bills/pay', 'POST', data);
export const importAccountingInvoiceToBill = (invoiceId: string): Promise<any> =>
    apiRequest<any>(`/bills/import/accounting-invoices/${invoiceId}`, 'POST');
export const syncBillLinkedService = (billId: string): Promise<any> =>
    apiRequest<any>(`/bills/${billId}/sync-linked-service`, 'POST');

export const getCashierMovements = (): Promise<any[]> =>
    safeFetchList<any>('/cashier/movements');
export const getCashierAccounts = (): Promise<any[]> =>
    safeFetchList<any>('/cashier/accounts');
export const getCashierReconciliations = (): Promise<any[]> =>
    safeFetchList<any>('/cashier/reconciliations');

export const getCashRegisters = (): Promise<any[]> =>
    safeFetchList<any>('/cash-registers');
export const createCashRegister = (data: any): Promise<any> =>
    apiRequest<any>('/cash-registers', 'POST', data);
export const assignCashierToRegister = (registerId: string, data: any): Promise<any> =>
    apiRequest<any>(`/cash-registers/${registerId}/assign`, 'POST', data);

export const getCashiers = (): Promise<any[]> =>
    safeFetchList<any>('/cashiers/with-profile');
export const createCashier = (data: any): Promise<any> =>
    apiRequest<any>('/cashiers', 'POST', data);
export const getCashierSelfProfile = (): Promise<any> =>
    apiRequest<any>('/cashiers/self-profile');

export const getCashierDashboardStats = (): Promise<any> =>
    apiRequest<any>('/dashboard/stats');
export const getCashierTransactions = (): Promise<any[]> =>
    safeFetchList<any>('/transactions');
export const getCashierRecentTransactions = (): Promise<any[]> =>
    safeFetchList<any>('/transactions/recent');

export const getXReport = (sessionId: string): Promise<any> =>
    apiRequest<any>(`/reports/x/${sessionId}`);
export const getZReport = (sessionId: string): Promise<any> =>
    apiRequest<any>(`/reports/z/${sessionId}`);
export const getSessionReport = (sessionId: string): Promise<any> =>
    apiRequest<any>(`/reports/session/${sessionId}`);

export const withdrawFromAccount = (data: any): Promise<any> =>
    apiRequest<any>('/accounts/withdraw', 'POST', data);
export const transferBetweenAccounts = (data: any): Promise<any> =>
    apiRequest<any>('/accounts/transfer', 'POST', data);

export const createFundRequest = (data: any): Promise<any> =>
    apiRequest<any>('/cashier/fund-requests', 'POST', data);

// ─── RH ───────────────────────────────────────────────────────────────────────

export const getEmployees = async (): Promise<any[]> => {
    const organizationId = getStoredOrganizationId();
    if (!organizationId) return [];
    return safeFetchList<any>(`/employees?organizationId=${encodeURIComponent(organizationId)}`);
};
export const inviteEmployee = async (data: any): Promise<any> => {
    const organizationId = getStoredOrganizationId();
    if (!organizationId) throw new Error("Aucune organisation active.");
    return apiRequest<any>(
        `/employees/invite?organizationId=${encodeURIComponent(organizationId)}`,
        'POST',
        data,
        { 'X-Organization-Id': organizationId },
    );
};
export const deleteEmployee = (membershipId: string): Promise<void> =>
    apiRequest<void>(`/employees/${membershipId}`, 'DELETE');
export const getEmployeeRoles = (): Promise<any[]> => {
    const organizationId = getStoredOrganizationId();
    return safeFetchList<any>(`/employees/roles${organizationId ? `?organizationId=${encodeURIComponent(organizationId)}` : ''}`);
};

export const getLeaves = (): Promise<any[]> =>
    safeFetchList<any>('/leaves');
export const createLeave = (data: any): Promise<any> =>
    apiRequest<any>('/leaves', 'POST', data);
export const updateLeave = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/leaves/${id}`, 'PATCH', data);
export const deleteLeave = (id: string): Promise<void> =>
    apiRequest<void>(`/leaves/${id}`, 'DELETE');

export const getPayrolls = (): Promise<any[]> =>
    safeFetchList<any>('/payrolls');
export const createPayroll = (data: any): Promise<any> =>
    apiRequest<any>('/payrolls', 'POST', data);
export const updatePayroll = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/payrolls/${id}`, 'PATCH', data);

export const getExpenses = (): Promise<any[]> =>
    safeFetchList<any>('/expenses');
export const createExpense = (data: any): Promise<any> =>
    apiRequest<any>('/expenses', 'POST', data);
export const updateExpense = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/expenses/${id}`, 'PATCH', data);
export const deleteExpense = (id: string): Promise<void> =>
    apiRequest<void>(`/expenses/${id}`, 'DELETE');

export const getMissionOrders = (): Promise<any[]> =>
    safeFetchList<any>('/mission-orders');
export const createMissionOrder = (data: any): Promise<any> =>
    apiRequest<any>('/mission-orders', 'POST', data);
export const updateMissionOrder = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/mission-orders/${id}`, 'PATCH', data);

export const getTimesheets = (): Promise<any[]> =>
    safeFetchList<any>('/timesheets');
export const createTimesheet = (data: any): Promise<any> =>
    apiRequest<any>('/timesheets', 'POST', data);

export const getSkills = (): Promise<any[]> =>
    safeFetchList<any>('/skills');
export const createSkill = (data: any): Promise<any> =>
    apiRequest<any>('/skills', 'POST', data);

export const getTrainings = (): Promise<any[]> =>
    safeFetchList<any>('/trainings');
export const createTraining = (data: any): Promise<any> =>
    apiRequest<any>('/trainings', 'POST', data);
export const getTrainingBudget = (): Promise<any> =>
    apiRequest<any>('/training-budgets');

export const getRecruitments = (): Promise<any[]> =>
    safeFetchList<any>('/recruitments');
export const createRecruitment = (data: any): Promise<any> =>
    apiRequest<any>('/recruitments', 'POST', data);

export const getSocialDeclarations = (): Promise<any[]> =>
    safeFetchList<any>('/social-declarations');
export const createSocialDeclaration = (data: any): Promise<any> =>
    apiRequest<any>('/social-declarations', 'POST', data);

export const getMedicalRecords = (): Promise<any[]> =>
    safeFetchList<any>('/medical-records');

export const getHrmKpis = (): Promise<any> =>
    apiRequest<any>('/rh-kpis');

// ─── RESSOURCES & ACTIFS ─────────────────────────────────────────────────────

export const getResources = (params?: string): Promise<any[]> =>
    safeFetchList<any>(`/resources${params ? `?${params}` : ''}`);
export const createResource = (data: any): Promise<any> =>
    apiRequest<any>('/resources', 'POST', data);
export const updateResource = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/resources/${id}`, 'PATCH', data);
export const deleteResource = (id: string): Promise<void> =>
    apiRequest<void>(`/resources/${id}`, 'DELETE');
export const assignResource = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/resources/${id}/assignments`, 'POST', data);
export const unassignResource = (id: string): Promise<any> =>
    apiRequest<any>(`/resources/${id}/unassign`, 'POST');
export const reserveResource = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/resources/${id}/reservations`, 'POST', data);
export const maintenanceResource = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/resources/${id}/maintenance`, 'POST', data);
export const disposeResource = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/resources/${id}/dispose`, 'POST', data);
export const getResourceAssetProfile = (id: string): Promise<any> =>
    apiRequest<any>(`/resources/${id}/asset-profile`);
export const updateResourceAssetProfile = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/resources/${id}/asset-profile`, 'PUT', data);
export const retireResource = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/resources/${id}/retire`, 'POST', data);

export const getOrganizationAdvancedAssets = (orgId: string): Promise<any[]> =>
    safeFetchList<any>(`/organizations/${orgId}/advanced-assets`);
export const getOrganizationAssetPortfolio = (orgId: string): Promise<any> =>
    apiRequest<any>(`/organizations/${orgId}/asset-portfolio`);
export const getWarehouseAssetPortfolio = (warehouseId: string): Promise<any> =>
    apiRequest<any>(`/warehouses/${warehouseId}/asset-portfolio`);

export const getPhysicalSpaces = (orgId: string, agencyId: string): Promise<any[]> =>
    safeFetchList<any>(`/organizations/${orgId}/agencies/${agencyId}/physical-spaces`);
export const createPhysicalSpace = (orgId: string, agencyId: string, data: any): Promise<any> =>
    apiRequest<any>(`/organizations/${orgId}/agencies/${agencyId}/physical-spaces`, 'POST', data);

// ─── DOCUMENTS & GOUVERNANCE ─────────────────────────────────────────────────

export const getDocumentHub = (orgId: string): Promise<any> =>
    apiRequest<any>(`/document-hub/organizations/${orgId}`);
export const createDocumentLink = (data: any): Promise<any> =>
    apiRequest<any>('/document-hub/links', 'POST', data);
export const getDocumentHubByTarget = (targetType: string, targetId: string): Promise<any> =>
    apiRequest<any>(`/document-hub/targets/${targetType}/${targetId}`);

export const getDocumentGovernanceOverview = (orgId: string): Promise<any> =>
    apiRequest<any>(`/document-governance/organizations/${orgId}/overview`);
export const setDocumentGovernancePolicy = (orgId: string, targetType: string, category: string, data: any): Promise<any> =>
    apiRequest<any>(`/document-governance/organizations/${orgId}/policies/${targetType}/${category}`, 'PUT', data);
export const createDocumentReview = (documentLinkId: string, data: any): Promise<any> =>
    apiRequest<any>(`/document-governance/documents/${documentLinkId}/reviews`, 'POST', data);

// Points d'Intérêt
export const getPois = (): Promise<any[]> =>
    safeFetchList<any>('/pois');
export const createPoi = (data: any): Promise<any> =>
    apiRequest<any>('/pois', 'POST', data);
export const deletePoi = (id: string): Promise<void> =>
    apiRequest<void>(`/pois/${id}`, 'DELETE');
export const linkPoi = (data: any): Promise<any> =>
    apiRequest<any>('/pois/link', 'POST', data);
export const getOrganizationPois = (orgId: string): Promise<any[]> =>
    safeFetchList<any>(`/organizations/points-of-interest?organizationId=${orgId}`);

// Observabilité
export const getObservabilityRuntime = (): Promise<any> =>
    apiRequest<any>('/observability/runtime');
export const getOutboxEvents = (): Promise<any[]> =>
    safeFetchList<any>('/observability/outbox/events');
export const getOutboxSummary = (): Promise<any> =>
    apiRequest<any>('/observability/outbox/summary');
export const getProjections = (): Promise<any[]> =>
    safeFetchList<any>('/observability/projections');
export const getProjectionsSummary = (): Promise<any> =>
    apiRequest<any>('/observability/projections/summary');

// Système & Audit
export const getSystemAuditsMe = (): Promise<any[]> =>
    safeFetchList<any>('/system-audits/me');
export const getSystemAuditsOrganization = (): Promise<any[]> =>
    safeFetchList<any>('/system-audits/organization');
export const searchSystemAudits = (params: string): Promise<any[]> =>
    safeFetchList<any>(`/system-audits/organization/search?${params}`);
export const getSystemAuditsIntegrityCheck = (): Promise<any> =>
    apiRequest<any>('/system-audits/integrity-check');

// Blockchain
export const getBlockchainBlocks = (): Promise<any[]> =>
    safeFetchList<any>('/v1/blockchain/blocks');
export const getBlockchainTransactions = (): Promise<any[]> =>
    safeFetchList<any>('/v1/blockchain/transactions');
export const createBlockchainAnchor = (data: any): Promise<any> =>
    apiRequest<any>('/v1/blockchain/anchors', 'POST', data);
export const createBlockchainTransaction = (data: any): Promise<any> =>
    apiRequest<any>('/v1/blockchain/transactions', 'POST', data);
export const createBlockchainWallet = (data: any): Promise<any> =>
    apiRequest<any>('/v1/blockchain/wallets', 'POST', data);
export const getBlockchainWallets = (): Promise<any[]> =>
    safeFetchList<any>('/v1/blockchain/wallets');
export const validateBlockchain = (): Promise<any> =>
    apiRequest<any>('/v1/blockchain/validate');

// ─── ORGANISATIONS & ACTEURS ─────────────────────────────────────────────────

export const getOrganizations = (): Promise<any[]> =>
    safeFetchList<any>('/organizations/my');
export const createOrganization = (data: any): Promise<any> =>
    apiRequest<any>('/organizations', 'POST', data);
export const approveOrganization = (id: string): Promise<any> =>
    apiRequest<any>(`/organizations/${id}/approve`, 'POST');
export const suspendOrganization = (id: string): Promise<any> =>
    apiRequest<any>(`/organizations/${id}/suspend`, 'POST');
export const getOrganizationDomains = (id: string): Promise<any[]> =>
    safeFetchList<any>(`/organizations/${id}/domains`);
export const getOrganizationActivities = (id: string): Promise<any[]> =>
    safeFetchList<any>(`/organizations/${id}/activities`);
export const getOrganizationServices = (id: string): Promise<any[]> =>
    safeFetchList<any>(`/organizations/${id}/services`);
export const subscribeOrganizationService = (id: string, data: {
    serviceCode: string;
    requestQuotaLimit?: number;
    requestQuotaWindowSeconds?: number;
}): Promise<any> =>
    apiRequest<any>(`/organizations/${id}/services`, 'POST', {
        serviceCode: data.serviceCode,
        requestQuotaLimit: data.requestQuotaLimit ?? 10000,
        requestQuotaWindowSeconds: data.requestQuotaWindowSeconds ?? 60,
    }, { 'X-Organization-Id': id });
export const getServiceCatalog = (): Promise<any[]> =>
    safeFetchList<any>('/organizations/services/catalog');
export const getOrganizationStructure = (): Promise<any[]> =>
    safeFetchList<any>('/organizations/structure');

export const getActors = (): Promise<any[]> =>
    safeFetchList<any>('/actors');
export const createActor = (data: any): Promise<any> =>
    apiRequest<any>('/actors', 'POST', data);
export const getMyActor = (): Promise<any> =>
    apiRequest<any>('/actors/me');
export const updateMyActor = (data: any): Promise<any> =>
    apiRequest<any>('/actors/me', 'PUT', data);

export const getContacts = (): Promise<any[]> =>
    safeFetchList<any>('/contacts');
export const createContact = (data: any): Promise<any> =>
    apiRequest<any>('/contacts', 'POST', data);
export const deleteContact = (id: string): Promise<void> =>
    apiRequest<void>(`/contacts/${id}`, 'DELETE');

export const getAddresses = (): Promise<any[]> =>
    safeFetchList<any>('/addresses');
export const createAddress = (data: any): Promise<any> =>
    apiRequest<any>('/addresses', 'POST', data);
export const deleteAddress = (id: string): Promise<void> =>
    apiRequest<void>(`/addresses/${id}`, 'DELETE');

// ─── ADMINISTRATION ───────────────────────────────────────────────────────────

export const getAdminPermissions = (): Promise<any[]> =>
    safeFetchList<any>('/administration/permissions');
export const getAdminRoles = (): Promise<any[]> =>
    safeFetchList<any>('/administration/roles');
export const createAdminRole = (data: any): Promise<any> =>
    apiRequest<any>('/administration/roles', 'POST', data);
export const updateAdminRolePermissions = (roleId: string, data: any): Promise<any> =>
    apiRequest<any>(`/administration/roles/${roleId}/permissions`, 'PUT', data);
export const deleteAdminRole = (roleId: string): Promise<void> =>
    apiRequest<void>(`/administration/roles/${roleId}`, 'DELETE');
export const cloneAdminRole = (roleId: string): Promise<any> =>
    apiRequest<any>(`/administration/roles/${roleId}/clone`, 'POST');
export const getUserRoles = (userId: string): Promise<any[]> =>
    safeFetchList<any>(`/administration/users/${userId}/roles`);
export const assignUserRole = (userId: string, data: any): Promise<any> =>
    apiRequest<any>(`/administration/users/${userId}/roles`, 'POST', data);
export const removeUserRole = (userId: string, assignmentId: string): Promise<void> =>
    apiRequest<void>(`/administration/users/${userId}/roles/${assignmentId}`, 'DELETE');
export const getAdminAudit = (): Promise<any[]> =>
    safeFetchList<any>('/administration/audit');
export const getAdminSettings = (): Promise<any> =>
    apiRequest<any>('/administration/settings/general-options');
export const getAdminGovernance = (): Promise<any> =>
    apiRequest<any>('/administration/governance/organizations');
export const getAdminRoleTemplates = (): Promise<any[]> =>
    safeFetchList<any>('/administration/role-templates');

// ─── PRODUITS (extensions) ────────────────────────────────────────────────────

export const getProductCategories = (): Promise<any[]> =>
    safeFetchList<any>('/product-categories');
export const createProductCategory = (data: any): Promise<any> =>
    apiRequest<any>('/product-categories', 'POST', data);
export const getProductVariants = (productId: string): Promise<any[]> =>
    safeFetchList<any>(`/products/${productId}/variants`);
export const createProductVariant = (productId: string, data: any): Promise<any> =>
    apiRequest<any>(`/products/${productId}/variants`, 'POST', data);
export const getProductPrices = (productId: string): Promise<any[]> =>
    safeFetchList<any>(`/products/${productId}/prices`);
export const createProductPrice = (productId: string, data: any): Promise<any> =>
    apiRequest<any>(`/products/${productId}/prices`, 'POST', data);
export const getProductBatches = (productId: string): Promise<any[]> =>
    safeFetchList<any>(`/products/${productId}/batches`);
export const searchProducts = (q: string): Promise<any[]> =>
    safeFetchList<any>(`/products/search?q=${q}`);

// ─── VENTES (extensions) ─────────────────────────────────────────────────────

export const getSalesOrders = (): Promise<any[]> =>
    safeFetchList<any>('/sales/orders');
export const createSalesOrder = (data: any): Promise<any> =>
    apiRequest<any>('/sales/orders', 'POST', data);
export const confirmSalesOrder = (id: string): Promise<any> =>
    apiRequest<any>(`/sales/orders/${id}/confirm`, 'POST');
export const cancelSalesOrder = (id: string): Promise<any> =>
    apiRequest<any>(`/sales/orders/${id}/cancel`, 'POST');
export const updateSalesOrder = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/sales/orders/${id}`, 'PATCH', data);
export const deleteSalesOrder = (id: string): Promise<void> =>
    apiRequest<void>(`/sales/orders/${id}`, 'DELETE');

// ─── STOCK / INVENTAIRE (extensions) ─────────────────────────────────────────

export const createWarehouse = (data: any): Promise<any> =>
    apiRequest<any>('/warehouses', 'POST', data);
export const updateWarehouse = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/warehouses/${id}`, 'PATCH', data);
export const deleteWarehouse = (id: string): Promise<void> =>
    apiRequest<void>(`/warehouses/${id}`, 'DELETE');

export const getInventoryMovements = (): Promise<any[]> =>
    safeFetchList<any>('/inventory/movements');
export const createInventoryMovement = (data: any): Promise<any> =>
    apiRequest<any>('/inventory/movements', 'POST', data);
export const validateInventoryMovement = (id: string): Promise<any> =>
    apiRequest<any>(`/inventory/movements/${id}/validate`, 'POST');
export const getInventoryBalance = (): Promise<any> =>
    apiRequest<any>('/inventory/movements/balance');

export const getInventorySessions = (): Promise<any[]> =>
    safeFetchList<any>('/inventory/sessions');
export const createInventorySession = (data: any): Promise<any> =>
    apiRequest<any>('/inventory/sessions', 'POST', data);
export const validateInventorySession = (id: string): Promise<any> =>
    apiRequest<any>(`/inventories/${id}/validate`, 'POST');

export const getInventoryTransfers = (): Promise<any[]> =>
    safeFetchList<any>('/inventory/transfers');
export const createInventoryTransfer = (data: any): Promise<any> =>
    apiRequest<any>('/inventory/transfers', 'POST', data);
export const completeInventoryTransfer = (id: string): Promise<any> =>
    apiRequest<any>(`/inventory/transfers/${id}/complete`, 'POST');

export const getInventoryTransformations = (): Promise<any[]> =>
    safeFetchList<any>('/inventory/transformations');
export const createInventoryTransformation = (data: any): Promise<any> =>
    apiRequest<any>('/inventory/transformations', 'POST', data);
export const validateInventoryTransformation = (id: string): Promise<any> =>
    apiRequest<any>(`/inventory/transformations/${id}/validate`, 'POST');

// Campagnes d'inventaire généralisé
export const getInventoryCampaigns = (orgId: string): Promise<any[]> =>
    safeFetchList<any>(`/organizations/${orgId}/generalized-inventory-campaigns`);
export const createInventoryCampaign = (orgId: string, data: any): Promise<any> =>
    apiRequest<any>(`/organizations/${orgId}/generalized-inventory-campaigns`, 'POST', data);
export const submitInventoryCampaign = (orgId: string, id: string): Promise<any> =>
    apiRequest<any>(`/organizations/${orgId}/generalized-inventory-campaigns/${id}/submit`, 'POST');
export const approveInventoryCampaign = (orgId: string, id: string): Promise<any> =>
    apiRequest<any>(`/organizations/${orgId}/generalized-inventory-campaigns/${id}/approve`, 'POST');

// Paramètres (extensions)
export const getDocumentSequences = (): Promise<any[]> =>
    safeFetchList<any>('/settings/document-sequences');
export const createDocumentSequence = (data: any): Promise<any> =>
    apiRequest<any>('/settings/document-sequences', 'POST', data);
export const getBusinessDomains = (): Promise<any[]> =>
    safeFetchList<any>('/business-domains');
export const createBusinessDomain = (data: any): Promise<any> =>
    apiRequest<any>('/business-domains', 'POST', data);

// ─── TIERS (extensions) ───────────────────────────────────────────────────────

export const qualifyTier = (type: string, id: string, data: any): Promise<any> =>
    apiRequest<any>(`/${type}/${id}/qualification`, 'PATCH', data);
export const activateTier = (type: string, id: string): Promise<any> =>
    apiRequest<any>(`/${type}/${id}/activate`, 'PATCH');
export const deactivateTier = (type: string, id: string): Promise<any> =>
    apiRequest<any>(`/${type}/${id}/deactivate`, 'PATCH');
export const addTierBankAccount = (type: string, id: string, data: any): Promise<any> =>
    apiRequest<any>(`/${type}/${id}/bank-accounts`, 'POST', data);
export const setPrimaryBankAccount = (type: string, id: string, bankAccountId: string): Promise<any> =>
    apiRequest<any>(`/${type}/${id}/bank-accounts/${bankAccountId}/set-primary`, 'PATCH');
export const linkTierAccountingAccount = (type: string, id: string, data: any): Promise<any> =>
    apiRequest<any>(`/${type}/${id}/accounting-account`, 'PATCH', data);
export const recomputeTierScore = (type: string, id: string): Promise<any> =>
    apiRequest<any>(`/${type}/${id}/score/recompute`, 'POST');
export const convertProspect = (id: string): Promise<any> =>
    apiRequest<any>(`/prospects/${id}/convert`, 'POST');
export const getProspectConversionStats = (): Promise<any> =>
    apiRequest<any>('/prospects/statistics/conversions');
export const getTiersWithoutAccountingAccount = (type: string): Promise<any[]> =>
    safeFetchList<any>(`/${type}/without-accounting-account`);
export const getTiersWithoutBankAccount = (type: string): Promise<any[]> =>
    safeFetchList<any>(`/${type}/without-bank-account`);

// CRM Actions
export const getCrmActions = (): Promise<any[]> =>
    safeFetchList<any>('/v1/actions');
export const createCrmAction = (data: any): Promise<any> =>
    apiRequest<any>('/v1/actions', 'POST', data);
export const updateCrmAction = (id: string, data: any): Promise<any> =>
    apiRequest<any>(`/v1/actions/${id}`, 'PATCH', data);
export const deleteCrmAction = (id: string): Promise<void> =>
    apiRequest<void>(`/v1/actions/${id}`, 'DELETE');

// Portail tiers
export const getTierPortalProfile = (): Promise<any> =>
    apiRequest<any>('/v1/portal/me');
export const updateTierPortalProfile = (data: any): Promise<any> =>
    apiRequest<any>('/v1/portal/me', 'PATCH', data);
export const getTierPortalDashboard = (): Promise<any> =>
    apiRequest<any>('/v1/portal/dashboard');
export const getTierPortalBankAccounts = (): Promise<any[]> =>
    safeFetchList<any>('/v1/portal/bank-accounts');

// Auth (extensions)
export const requestOtp = (data: any): Promise<any> =>
    apiRequest<any>('/auth/otp', 'POST', data);
export const verifyOtp = (data: any): Promise<any> =>
    apiRequest<any>('/auth/otp/verify', 'POST', data);
export const enableMfa = (data: any): Promise<any> =>
    apiRequest<any>('/auth/mfa/enable', 'POST', data);
export const disableMfa = (data: any): Promise<any> =>
    apiRequest<any>('/auth/mfa/disable', 'POST', data);
export const refreshToken = (): Promise<any> =>
    apiRequest<any>('/auth/refresh', 'POST');
export const logoutUser = (): Promise<any> =>
    apiRequest<any>('/auth/logout', 'POST');
export const getMe = (): Promise<any> =>
    apiRequest<any>('/users/me');
export const updateMeOnboarding = (data: any): Promise<any> =>
    apiRequest<any>('/users/me/onboarding', 'PUT', data);

// Client applications
export const getClientApplications = (): Promise<any[]> =>
    safeFetchList<any>('/client-applications');
export const createClientApplication = (data: any): Promise<any> =>
    apiRequest<any>('/client-applications', 'POST', data);
export const rotateClientApplicationSecret = (id: string): Promise<any> =>
    apiRequest<any>(`/client-applications/${id}/rotate-secret`, 'POST');
export const revokeClientApplication = (id: string): Promise<any> =>
    apiRequest<any>(`/client-applications/${id}/revoke`, 'POST');

// Facturation legacy
export const getBonsCommande = (): Promise<any[]> =>
    safeFetchList<any>('/bon-commande');
export const createBonCommande = (data: any): Promise<any> =>
    apiRequest<any>('/bon-commande', 'POST', data);
export const getBonsLivraison = (): Promise<any[]> =>
    safeFetchList<any>('/bons-livraison');
export const createBonLivraison = (data: any): Promise<any> =>
    apiRequest<any>('/bons-livraison', 'POST', data);
export const effectuerLivraison = (id: string): Promise<any> =>
    apiRequest<any>(`/bons-livraison/${id}/effectuer`, 'POST');
export const getFacturesProforma = (): Promise<any[]> =>
    safeFetchList<any>('/factures-proforma');
export const createFactureProforma = (data: any): Promise<any> =>
    apiRequest<any>('/factures-proforma', 'POST', data);
export const getFacturesFournisseurs = (): Promise<any[]> =>
    safeFetchList<any>('/facture-fournisseurs');
export const createFactureFournisseur = (data: any): Promise<any> =>
    apiRequest<any>('/facture-fournisseurs', 'POST', data);

// Sync elasticsearch
export const syncElasticsearch = (): Promise<any> =>
    apiRequest<any>('/comptable/sync/elasticsearch', 'POST');

// General options -> general-options-controller (global app/business settings).
export const getGeneralOptions = async (): Promise<GeneralOptions> => {
    try {
        const res = await fetch(`${API_PREFIX}/general-options/api/settings/global`, {
            headers: buildHeaders(),
        });
        if (res.ok) {
            const data = unwrap<GeneralOptions>(await res.json());
            if (data) return data;
        }
    } catch {
        // fall through to defaults
    }
    return {
        companyName: "ComOps",
        address: "Système Local",
        phone: "",
        email: "",
        currency: "XAF",
        taxRate: 19.25,
    } as unknown as GeneralOptions;
};
export const updateGeneralOptions = (data: GeneralOptions): Promise<GeneralOptions> =>
    apiRequest<GeneralOptions>('/general-options/api/settings/global', 'PUT', data);

// Fiscal years -> accounting "exercices".
export const getFiscalYears = (): Promise<FiscalYear[]> =>
    apiRequest<FiscalYear[]>('/accounting/exercices');
export const createFiscalYear = (data: Omit<FiscalYear, 'id'>): Promise<FiscalYear> =>
    apiRequest<FiscalYear>('/accounting/exercices', 'POST', data);
export const updateFiscalYear = (id: string, data: Partial<FiscalYear>): Promise<FiscalYear> =>
    apiRequest<FiscalYear>(`/accounting/exercices/${id}`, 'PUT', data);
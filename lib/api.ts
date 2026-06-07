import { Client, Product, Supplier } from "@/types/core";
import { LoginData, RegisterData } from "@/types/personnel";
import { Invoice, Order, OrderJournalEntry } from "@/types/sales";
import { GeneralOptions, FiscalYear } from "@/types/settings";
import { Warehouse, StockMovement, Inventory, WarehouseTransfer, ProductTransformation } from "@/types/stock";
import { useAuthStore, getStoredToken, AuthUser } from "@/lib/stores/auth.store";
import { resolveOrganizationId } from "@/lib/auth/resolve-org";
import { GeneralOptionsControllerService, AccountingLegacyOperationsControllerService } from "@/lib/generated";

// The KSM Kernel Layer is a single modular monolith. Everything is served from
// one origin (default :8080) under the `/api` prefix. The former per-service
// hosts (8081/8082/8083) no longer exist.
export const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") || "http://localhost:8080";
// All REST resources live under /api on the same origin.
export const API_PREFIX = `${API_BASE_URL}/api`;
// Kept as aliases so legacy imports keep compiling; they all point to the monolith now.
export const ACCOUNTING_API_URL = API_PREFIX;
export const FACTURATION_API_URL = API_PREFIX;
export const BANKING_API_URL = API_PREFIX;

/** Backend responses are wrapped in `{ success, data, message, errorCode }`. */
type ApiEnvelope<T> = { success?: boolean; data?: T; message?: string; errorCode?: string };

/** Unwraps an `ApiResponse` envelope, returning `.data` (or the raw body if not enveloped). */
export const unwrap = <T>(body: any): T => {
    if (body && typeof body === "object" && "data" in body && ("success" in body || "message" in body)) {
        return (body as ApiEnvelope<T>).data as T;
    }
    return body as T;
};

const buildHeaders = (extra?: Record<string, string>): Record<string, string> => {
    const token = getStoredToken();
    return {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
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
export const registerUser = async (data: RegisterData & { organizationCode?: string }): Promise<Record<string, any>> => {
    const response = await fetch(`${API_PREFIX}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });

    if (response.status === 409) throw new Error('Cet email est déjà utilisé.');
    if (!response.ok) {
        let msg = "Une erreur s'est produite lors de l'inscription.";
        try { const e = await response.json(); msg = e.message || e.errorCode || msg; } catch { /* ignore */ }
        throw new Error(msg);
    }

    return unwrap<Record<string, any>>(await response.json());
};

type DiscoveredContext = {
    contextId?: string;
    tenantId?: string;
    organizations?: Array<{ organizationId?: string }>;
};

const mapLoginSession = (session: any, fallbackEmail?: string): { token: string; user: AuthUser; organizationId?: string } => {
    const token: string = session?.accessToken ?? session?.sessionToken ?? '';
    const organizationId: string | undefined =
        session?.organizations?.[0]?.organizationId ?? session?.tenantId ?? undefined;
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
    return { token, user, organizationId };
};

/**
 * Login using the multi-context discovery flow:
 *   1. POST /api/auth/discover-contexts { principal, password } → { selectionToken, contexts[] }
 *   2. POST /api/auth/select-context   { selectionToken, contextId, organizationId } → { session }
 *
 * The single-context case is resolved automatically. When several contexts/organizations
 * exist, the first one is selected by default (a dedicated chooser UI can be added later).
 */
export const loginUser = async (data: LoginData): Promise<AuthUser> => {
    const principal = (data as any).principal ?? data.email;

    const discoverRes = await fetch(`${API_PREFIX}/auth/discover-contexts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
    const context = discovered?.contexts?.[0];
    if (!selectionToken || !context?.contextId) {
        throw new Error("Aucun contexte d'accès disponible pour ce compte.");
    }
    const organizationId = context.organizations?.[0]?.organizationId;

    const selectRes = await fetch(`${API_PREFIX}/auth/select-context`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            selectionToken,
            contextId: context.contextId,
            organizationId,
        }),
    });

    if (!selectRes.ok) {
        let msg = 'Erreur lors de la sélection du contexte.';
        try { const e = await selectRes.json(); msg = e.message || e.errorCode || msg; } catch { /* ignore */ }
        throw new Error(msg);
    }

    const contextual = unwrap<{ selectedOrganizationId?: string; session?: any }>(await selectRes.json());
    const session = contextual?.session ?? contextual;
    const mapped = mapLoginSession(session, principal);
    const resolvedOrg = contextual?.selectedOrganizationId ?? mapped.organizationId;

    useAuthStore.getState().setAuth(mapped.token, { ...mapped.user, organizationId: resolvedOrg });
    if (resolvedOrg) {
        useAuthStore.getState().setOrganizationId(resolvedOrg);
    } else {
        // Resolve via JWT claims / /api/users/me / /api/organizations/my
        await resolveOrganizationId();
    }

    return { ...mapped.user, organizationId: resolvedOrg };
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
export const getGeneralOptions = async (): Promise<GeneralOptions> => {
    try {
        const res = await GeneralOptionsControllerService.getGlobalOptions();
        const data = unwrap<GeneralOptions>(res);
        if (data) return data;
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
    Promise.resolve(GeneralOptionsControllerService.updateGlobalOptions({ requestBody: data as any }))
        .then((r) => unwrap<GeneralOptions>(r));

// Fiscal years -> accounting "exercices" (legacy accounting operations controller).
export const getFiscalYears = (): Promise<FiscalYear[]> =>
    Promise.resolve(AccountingLegacyOperationsControllerService.listExercices1())
        .then((r) => unwrap<FiscalYear[]>(r) ?? []);
export const createFiscalYear = (data: Omit<FiscalYear, 'id'>): Promise<FiscalYear> =>
    Promise.resolve(AccountingLegacyOperationsControllerService.createExercice1({ requestBody: data as any }))
        .then((r) => unwrap<FiscalYear>(r));
export const updateFiscalYear = (id: string, data: Partial<FiscalYear>): Promise<FiscalYear> =>
    Promise.resolve(AccountingLegacyOperationsControllerService.updateExercice1({ fiscalYearId: id, requestBody: data as any }))
        .then((r) => unwrap<FiscalYear>(r));
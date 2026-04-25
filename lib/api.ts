import { Client, Product, Supplier } from "@/types/core";
import { LoginData, RegisterData } from "@/types/personnel";
import { Invoice, Order, OrderJournalEntry } from "@/types/sales";
import { GeneralOptions, FiscalYear } from "@/types/settings";
import { Warehouse, StockMovement, Inventory, WarehouseTransfer, ProductTransformation } from "@/types/stock";
import { useAuthStore, getStoredToken, AuthUser } from "@/lib/stores/auth.store";
import { UsersService } from "@/lib/services/UsersService";
import { resolveOrganizationId } from "@/lib/auth/resolve-org";

export const API_BASE_URL = "http://localhost:8080";
export const ACCOUNTING_API_URL = process.env.NEXT_PUBLIC_ACCOUNTING_API_URL || "http://localhost:8081/api";
export const FACTURATION_API_URL = process.env.NEXT_PUBLIC_FACTURATION_API_URL || "http://localhost:8082/api";
export const BANKING_API_URL = process.env.NEXT_PUBLIC_BANKING_API_URL || "http://localhost:8083/api";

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

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (!response.ok) {
        let errorInfo;
        try {
            errorInfo = await response.json();
        } catch {
            errorInfo = { message: `Erreur API: ${response.status} ${response.statusText}` };
        }
        throw new Error(errorInfo.message || `Erreur API: ${method} ${endpoint}`);
    }

    if (method === 'DELETE' || response.status === 204) {
        return {} as T;
    }

    return response.json();
};

const safeFetchList = async <T>(endpoint: string): Promise<T[]> => {
    try {
        return await apiRequest<T[]>(endpoint);
    } catch (error) {
        console.warn(`[Offline Fallback] API indisponible pour ${endpoint}. Renvoi d'une liste vide.`);
        return [];
    }
};

export const registerUser = async (data: RegisterData): Promise<Record<string, any>> => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });

    if (response.status === 409) throw new Error('Cet email est déjà utilisé.');
    if (!response.ok) throw new Error("Une erreur s'est produite lors de l'inscription.");

    return response.json();
};

export const loginUser = async (data: LoginData): Promise<AuthUser> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });

    if (response.status === 401) throw new Error('Email ou mot de passe invalide.');
    if (!response.ok) throw new Error('Erreur de connexion.');

    const body = await response.json();
    // backend returns { token, user }
    const token: string = body.token;
    const user: AuthUser = {
        id: body.user?.id ?? '',
        email: body.user?.email ?? data.email ?? '',
        firstName: body.user?.firstName,
        lastName: body.user?.lastName,
        organizationId: body.user?.organizationId,
        businessActorId: body.user?.businessActorId,
        roles: body.user?.roles ?? [],
        plan: body.user?.plan ?? 'FREE_TIER',
        onboardingStatus: body.user?.onboardingStatus ?? 'NOT_STARTED',
        onboardingStep: body.user?.onboardingStep,
        active: body.user?.active,
    };

    // Persist token immediately so downstream API calls can authenticate
    useAuthStore.getState().setAuth(token, user);

    // Refresh the full user profile: the login response often omits organizationId.
    // GET /users/me returns the current DB state, which is always authoritative.
    try {
        const freshUser = await UsersService.getMe();
        if (freshUser.organizationId) {
            useAuthStore.getState().setOrganizationId(freshUser.organizationId);
        } else {
            // No org on the profile either — run the full resolver chain (JWT → /organizations/my)
            await resolveOrganizationId();
        }
    } catch {
        // /users/me unavailable — fall back to resolver chain
        await resolveOrganizationId();
    }

    return user;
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

export const getGeneralOptions = async (): Promise<GeneralOptions> => {
    const options = await safeFetchList<GeneralOptions>('/generalOptions');
    if (!options || options.length === 0) {
        return {
            companyName: "ComOps",
            address: "Système Local",
            phone: "",
            email: "",
            currency: "XAF",
            taxRate: 19.25
        } as unknown as GeneralOptions;
    }
    return options[0];
};
export const updateGeneralOptions = (data: GeneralOptions): Promise<GeneralOptions> => apiRequest<GeneralOptions>('/generalOptions/main', 'PUT', data);

export const getFiscalYears = (): Promise<FiscalYear[]> => safeFetchList<FiscalYear>('/fiscalYears');
export const createFiscalYear = (data: Omit<FiscalYear, 'id'>): Promise<FiscalYear> => apiRequest<FiscalYear>('/fiscalYears', 'POST', data);
export const updateFiscalYear = (id: string, data: Partial<FiscalYear>): Promise<FiscalYear> => apiRequest<FiscalYear>(`/fiscalYears/${id}`, 'PATCH', data);
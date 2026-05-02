import { create } from "zustand"
import { Tier, TiersClient, TiersFournisseur, TiersCommercial, TiersProspect, TiersUser } from "@/types/tiers"
import { CustomerManagementService } from "@/lib/services/CustomerManagementService"
import { SupplierManagementService } from "@/lib/services/SupplierManagementService"
import { SalesAgentManagementService } from "@/lib/services/SalesAgentManagementService"
import { ProspectManagementService } from "@/lib/services/ProspectManagementService"
import { getStoredToken } from "@/lib/stores/auth.store"
import { resolveOrganizationId } from "@/lib/auth/resolve-org"
import { ACCOUNTING_API_URL } from "@/lib/api"

const ACCOUNTING_API = `${ACCOUNTING_API_URL}/accounting/comptes/generate`

/**
 * Calls the external accounting service to auto-generate an account number for a newly created tier.
 * Returns the generated code, or null if the service is unavailable.
 */
function toArray<T = any>(v: any): T[] {
    if (Array.isArray(v)) return v as T[]
    if (v && typeof v === 'object' && Array.isArray(v.content)) return v.content as T[]
    return []
}

async function generateAccountingCode(
    tierId: string,
    tierName: string,
    tierType: string,
): Promise<string | null> {
    try {
        const token = getStoredToken()
        const orgId = await resolveOrganizationId()
        const res = await fetch(ACCOUNTING_API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token ?? ''}`,
                'X-Organization-ID': orgId ?? '',
            },
            body: JSON.stringify({
                name: tierName,
                type: tierType.toUpperCase(),
                notes: `Compte généré automatiquement pour ${tierName}`,
                externalId: tierId,
            }),
        })
        if (!res.ok) return null
        const text = await res.text()
        try {
            const json = JSON.parse(text)
            return json.code ?? json.numeroCompte ?? json.accountNumber ?? null
        } catch {
            return text.replace(/^"|"$/g, '') || null
        }
    } catch {
        return null
    }
}

interface TiersStore {
    tiers: Tier[]
    isLoading: boolean
    fetchTiers: () => Promise<void>
    addTier: (tier: Omit<Tier, "id" | "createdAt" | "updatedAt">) => Promise<void>
    updateTier: (id: string, updates: Partial<Tier>) => Promise<void>
    deleteTier: (id: string, type: Tier['type']) => Promise<void>
    activateTier: (id: string, type: Tier['type']) => Promise<void>
    deactivateTier: (id: string, type: Tier['type']) => Promise<void>
    resendCredentials: (id: string, type: Tier['type']) => Promise<void>
    convertProspect: (id: string) => Promise<void>
    currentUser: TiersUser
    isSchedulerOpen: boolean
    schedulerTierId: string | null
    openScheduler: (id?: string) => void
    closeScheduler: () => void
}

const mockUser: TiersUser = {
    id: "user-1",
    email: "admin@comops.local",
    name: "Administrateur",
    role: "admin",
    permissions: {
        client: ['read', 'create', 'update', 'delete', 'export'],
        fournisseur: ['read', 'create', 'update', 'delete', 'export'],
        commercial: ['read', 'create', 'update', 'delete', 'export'],
        prospect: ['read', 'create', 'update', 'delete', 'export']
    }
}

export const useTiersStore = create<TiersStore>((set, get) => ({
    tiers: [],
    isLoading: false,
    currentUser: mockUser,
    isSchedulerOpen: false,
    schedulerTierId: null,

    openScheduler: (id) => set({ isSchedulerOpen: true, schedulerTierId: id || null }),
    closeScheduler: () => set({ isSchedulerOpen: false, schedulerTierId: null }),

    fetchTiers: async () => {
        const tenantId = await resolveOrganizationId()
        if (!tenantId) return

        set({ isLoading: true })
        try {
            const [customers, suppliers, agents, prospects] = await Promise.all([
                CustomerManagementService.getAllCustomers(tenantId).catch(() => []),
                SupplierManagementService.getAllSuppliers(tenantId).catch(() => []),
                SalesAgentManagementService.getAllAgents(tenantId).catch(() => []),
                ProspectManagementService.getAllProspects(tenantId).catch(() => [])
            ])

            const mappedCustomers = toArray(customers).map(c => ({
                ...c,
                type: 'client' as const,
                id: c.id!,
                name: c.name || '',
                createdAt: c.createdAt ? new Date(c.createdAt) : new Date(),
                updatedAt: c.updatedAt ? new Date(c.updatedAt) : new Date(),
            } as TiersClient))

            const mappedSuppliers = toArray(suppliers).map(s => ({
                ...s,
                type: 'fournisseur' as const,
                id: s.id!,
                name: s.name || '',
                createdAt: s.createdAt ? new Date(s.createdAt) : new Date(),
                updatedAt: s.updatedAt ? new Date(s.updatedAt) : new Date(),
            } as TiersFournisseur))

            const mappedAgents = toArray(agents).map(a => ({
                ...a,
                type: 'commercial' as const,
                id: a.id!,
                name: a.name || '',
                createdAt: a.createdAt ? new Date(a.createdAt) : new Date(),
                updatedAt: a.updatedAt ? new Date(a.updatedAt) : new Date(),
            } as TiersCommercial))

            const mappedProspects = toArray(prospects).map(p => ({
                ...p,
                type: 'prospect' as const,
                id: p.id!,
                name: p.name || '',
                createdAt: p.createdAt ? new Date(p.createdAt) : new Date(),
                updatedAt: p.updatedAt ? new Date(p.updatedAt) : new Date(),
            } as TiersProspect))

            set({ tiers: [...mappedCustomers, ...mappedSuppliers, ...mappedAgents, ...mappedProspects] })
        } catch (error) {
            console.error("Error fetching tiers:", error)
        } finally {
            set({ isLoading: false })
        }
    },

    addTier: async (tierData) => {
        const tenantId = await resolveOrganizationId()
        if (!tenantId) throw new Error("Aucune organisation active. Veuillez vous connecter ou créer une organisation.")
        try {
            let backendCreated;

            // Strip server-assigned / frontend-only fields before sending to the backend
            const {
                type: _tierCategory,
                id: _id, createdAt: _createdAt, updatedAt: _updatedAt, tenantId: _tenantId,
                pays, complement, typeEntreprise,
                categoriesVente, modesPaiementClient,
                ...tierRest
            } = tierData as any

            const rawBody: Record<string, any> = {
                ...tierRest,
                ...(typeEntreprise && { type: typeEntreprise }),
                ...(pays && { country: pays }),
                ...(complement && { addressComplement: complement }),
                // Map sale category checkboxes to backend boolean flags (client only)
                ...(categoriesVente && {
                    retailSale: (categoriesVente as string[]).includes('DETAIL'),
                    semiWholesale: (categoriesVente as string[]).includes('DEMI_GROS'),
                    wholesale: (categoriesVente as string[]).includes('GROS'),
                    superWholesale: (categoriesVente as string[]).includes('SUPER_GROS'),
                }),
            }
            // Spring Boot rejects empty strings on enum/numeric fields — strip them out
            const requestBody = Object.fromEntries(
                Object.entries(rawBody).filter(([, v]) => v !== '' && v !== null && v !== undefined)
            )

            if (tierData.type === 'client') {
                backendCreated = await CustomerManagementService.createCustomer(tenantId, requestBody)
            } else if (tierData.type === 'fournisseur') {
                backendCreated = await SupplierManagementService.createSupplier(tenantId, requestBody)
            } else if (tierData.type === 'commercial') {
                backendCreated = await SalesAgentManagementService.createAgent(tenantId, requestBody)
            } else if (tierData.type === 'prospect') {
                backendCreated = await ProspectManagementService.createProspect(tenantId, requestBody)
            }

            const tierId = backendCreated?.id || crypto.randomUUID()

            const newTier = {
                ...backendCreated,
                ...tierData,
                id: tierId,
                createdAt: backendCreated?.createdAt ? new Date(backendCreated.createdAt) : new Date(),
                updatedAt: backendCreated?.updatedAt ? new Date(backendCreated.updatedAt) : new Date(),
            } as Tier

            set((state) => ({ tiers: [...state.tiers, newTier] }))

            // Auto-generate accounting code (best-effort — does not block tier creation)
            const accountCode = await generateAccountingCode(tierId, tierData.name, tierData.type)
            if (accountCode) {
                if (tierData.type === 'client') {
                    await CustomerManagementService.defineAccountingAccount3(tierId, accountCode).catch(() => null)
                } else if (tierData.type === 'fournisseur') {
                    await SupplierManagementService.defineAccountingAccount(tierId, accountCode).catch(() => null)
                } else if (tierData.type === 'commercial') {
                    await SalesAgentManagementService.defineAccountingAccount1(tierId, accountCode).catch(() => null)
                } else if (tierData.type === 'prospect') {
                    await ProspectManagementService.defineAccountingAccount2(tierId, accountCode).catch(() => null)
                }
                set((state) => ({
                    tiers: state.tiers.map(t =>
                        t.id === tierId ? { ...t, accountingAccount: accountCode } as Tier : t
                    )
                }))
            }
        } catch (error) {
            console.error("Error adding tier:", error)
            throw error;
        }
    },

    updateTier: async (id, updates) => {
        try {
            const state = get()
            const existingTier = state.tiers.find(t => t.id === id)
            if (!existingTier) throw new Error("Tier not found")

            // If only accountingAccount is being updated (like from Auto-Generate button)
            const keys = Object.keys(updates);
            if (keys.length === 1 && keys[0] === 'accountingAccount' && updates.accountingAccount) {
                if (existingTier.type === 'client') {
                    await CustomerManagementService.defineAccountingAccount3(id, updates.accountingAccount)
                } else if (existingTier.type === 'fournisseur') {
                    await SupplierManagementService.defineAccountingAccount(id, updates.accountingAccount)
                } else if (existingTier.type === 'commercial') {
                    await SalesAgentManagementService.defineAccountingAccount1(id, updates.accountingAccount)
                } else if (existingTier.type === 'prospect') {
                    await ProspectManagementService.defineAccountingAccount2(id, updates.accountingAccount)
                }
            } else {
                // Strip empty strings so Spring Boot enum fields don't reject the request
                const cleanUpdates = Object.fromEntries(
                    Object.entries(updates).filter(([, v]) => v !== '' && v !== null && v !== undefined)
                )
                if (existingTier.type === 'client') {
                    await CustomerManagementService.updateCustomer(id, cleanUpdates as any)
                } else if (existingTier.type === 'fournisseur') {
                    await SupplierManagementService.updateSupplier(id, cleanUpdates as any)
                } else if (existingTier.type === 'commercial') {
                    await SalesAgentManagementService.updateAgent(id, cleanUpdates as any)
                } else if (existingTier.type === 'prospect') {
                    await ProspectManagementService.updateProspect(id, cleanUpdates as any)
                }
            }

            set((state) => ({
                tiers: state.tiers.map(t =>
                    t.id === id ? { ...t, ...updates, updatedAt: new Date() } as Tier : t
                )
            }))
        } catch (error) {
            console.error("Error updating tier:", error)
            throw error;
        }
    },

    deleteTier: async (id, type) => {
        try {
            if (type === 'client') {
                await CustomerManagementService.deleteCustomer(id)
            } else if (type === 'fournisseur') {
                await SupplierManagementService.deleteSupplier(id)
            } else if (type === 'commercial') {
                await SalesAgentManagementService.deleteSalesAgent(id)
            } else if (type === 'prospect') {
                await ProspectManagementService.deleteProspect(id)
            }

            set((state) => ({
                tiers: state.tiers.filter(t => t.id !== id)
            }))
        } catch (error) {
            console.error("Error deleting tier:", error)
            throw error;
        }
    },

    activateTier: async (id, type) => {
        try {
            if (type === 'client') {
                await CustomerManagementService.activateCustomer(id)
            } else if (type === 'fournisseur') {
                await SupplierManagementService.activateSupplier(id)
            } else if (type === 'commercial') {
                await SalesAgentManagementService.activateAgent(id)
            } else if (type === 'prospect') {
                await ProspectManagementService.activateProspect(id)
            }
            set((state) => ({
                tiers: state.tiers.map(t =>
                    t.id === id ? { ...t, active: true, updatedAt: new Date() } as Tier : t
                )
            }))
        } catch (error) {
            console.error("Error activating tier:", error)
            throw error;
        }
    },

    deactivateTier: async (id, type) => {
        try {
            if (type === 'client') {
                await CustomerManagementService.deactivateCustomer(id)
            } else if (type === 'fournisseur') {
                await SupplierManagementService.deactivateSupplier(id)
            } else if (type === 'commercial') {
                await SalesAgentManagementService.deactivateAgent(id)
            } else if (type === 'prospect') {
                await ProspectManagementService.deactivateProspect(id)
            }
            set((state) => ({
                tiers: state.tiers.map(t =>
                    t.id === id ? { ...t, active: false, updatedAt: new Date() } as Tier : t
                )
            }))
        } catch (error) {
            console.error("Error deactivating tier:", error)
            throw error;
        }
    },

    resendCredentials: async (id, type) => {
        try {
            if (type === 'client') {
                await CustomerManagementService.resendCredentials(id)
            } else if (type === 'fournisseur') {
                await SupplierManagementService.resendCredentials(id)
            } else if (type === 'commercial') {
                await SalesAgentManagementService.resendCredentials(id)
            } else if (type === 'prospect') {
                await ProspectManagementService.resendCredentials(id)
            }
        } catch (error: any) {
            const msg: string = error?.message ?? ''
            if (msg.toLowerCase().includes('portail') || msg.toLowerCase().includes('compte')) {
                throw new Error("Aucun compte portail pour ce tiers. Créez d'abord un accès via le menu portail.")
            }
            throw error;
        }
    },

    convertProspect: async (id) => {
        try {
            const customer = await ProspectManagementService.convertProspectToCustomer(id)
            // Remove the prospect, add the new customer
            set((state) => ({
                tiers: [
                    ...state.tiers.filter(t => t.id !== id),
                    {
                        ...customer,
                        type: 'client' as const,
                        id: customer.id!,
                        name: customer.name || '',
                        createdAt: customer.createdAt ? new Date(customer.createdAt) : new Date(),
                        updatedAt: customer.updatedAt ? new Date(customer.updatedAt) : new Date(),
                    } as Tier
                ]
            }))
        } catch (error) {
            console.error("Error converting prospect:", error)
            throw error;
        }
    },
}))

import { create } from "zustand"
import { Tier, TiersClient, TiersFournisseur, TiersCommercial, TiersProspect, TiersUser } from "@/types/tiers"
import { CustomerManagementService } from "@/lib/services/CustomerManagementService"
import { SupplierManagementService } from "@/lib/services/SupplierManagementService"
import { SalesAgentManagementService } from "@/lib/services/SalesAgentManagementService"
import { ProspectManagementService } from "@/lib/services/ProspectManagementService"

// Assume a generic tenant/organization ID to pass for standard requests if not from context
const DEFAULT_TENANT_ID = "4e177ff2-89b8-4d24-926a-5763dfa1b19a"

interface TiersStore {
    tiers: Tier[]
    isLoading: boolean
    fetchTiers: () => Promise<void>
    addTier: (tier: Omit<Tier, "id" | "createdAt" | "updatedAt">) => Promise<void>
    updateTier: (id: string, updates: Partial<Tier>) => Promise<void>
    deleteTier: (id: string, type: Tier['type']) => Promise<void>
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
        set({ isLoading: true })
        try {
            const [customers, suppliers, agents, prospects] = await Promise.all([
                CustomerManagementService.getAllCustomers(DEFAULT_TENANT_ID).catch(() => []),
                SupplierManagementService.getAllSuppliers(DEFAULT_TENANT_ID).catch(() => []),
                SalesAgentManagementService.getAllAgents(DEFAULT_TENANT_ID).catch(() => []),
                ProspectManagementService.getAllProspects(DEFAULT_TENANT_ID).catch(() => [])
            ])

            const mappedCustomers = customers.map(c => ({
                ...c,
                type: 'client' as const,
                id: c.id!,
                name: c.name || '',
                createdAt: c.createdAt ? new Date(c.createdAt) : new Date(),
                updatedAt: c.updatedAt ? new Date(c.updatedAt) : new Date(),
            } as TiersClient))

            const mappedSuppliers = suppliers.map(s => ({
                ...s,
                type: 'fournisseur' as const,
                id: s.id!,
                name: s.name || '',
                createdAt: s.createdAt ? new Date(s.createdAt) : new Date(),
                updatedAt: s.updatedAt ? new Date(s.updatedAt) : new Date(),
            } as TiersFournisseur))

            const mappedAgents = agents.map(a => ({
                ...a,
                type: 'commercial' as const,
                id: a.id!,
                name: a.name || '',
                createdAt: a.createdAt ? new Date(a.createdAt) : new Date(),
                updatedAt: a.updatedAt ? new Date(a.updatedAt) : new Date(),
            } as TiersCommercial))

            const mappedProspects = prospects.map(p => ({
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
        try {
            let backendCreated;

            // Map common fields properly if needed
            const requestBody = {
                ...tierData,
                name: tierData.name
            } as any;

            if (tierData.type === 'client') {
                backendCreated = await CustomerManagementService.createCustomer(DEFAULT_TENANT_ID, requestBody)
            } else if (tierData.type === 'fournisseur') {
                backendCreated = await SupplierManagementService.createSupplier(DEFAULT_TENANT_ID, requestBody)
            } else if (tierData.type === 'commercial') {
                backendCreated = await SalesAgentManagementService.createAgent(DEFAULT_TENANT_ID, requestBody)
            } else if (tierData.type === 'prospect') {
                backendCreated = await ProspectManagementService.createProspect(DEFAULT_TENANT_ID, requestBody)
            }

            const newTier = {
                ...backendCreated,
                ...tierData,
                id: backendCreated?.id || crypto.randomUUID(),
                createdAt: backendCreated?.createdAt ? new Date(backendCreated.createdAt) : new Date(),
                updatedAt: backendCreated?.updatedAt ? new Date(backendCreated.updatedAt) : new Date(),
            } as Tier

            set((state) => ({ tiers: [...state.tiers, newTier] }))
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
                // For full updates
                if (existingTier.type === 'client') {
                    await CustomerManagementService.updateCustomer(id, updates as any)
                } else if (existingTier.type === 'fournisseur') {
                    await SupplierManagementService.updateSupplier(id, updates as any)
                } else if (existingTier.type === 'commercial') {
                    await SalesAgentManagementService.updateAgent(id, updates as any)
                } else if (existingTier.type === 'prospect') {
                    await ProspectManagementService.updateProspect(id, updates as any)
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
    }
}))

import { create } from "zustand"
import { Tier, TiersClient, TiersFournisseur, TiersCommercial, TiersProspect, TiersUser, TierType } from "@/types/tiers"
import { CustomerManagementService } from "@/lib/services/CustomerManagementService"
import { SupplierManagementService } from "@/lib/services/SupplierManagementService"
import { SalesAgentManagementService } from "@/lib/services/SalesAgentManagementService"
import { ProspectManagementService } from "@/lib/services/ProspectManagementService"
import { resolveOrganizationId } from "@/lib/auth/resolve-org"
import {
    buildCreateTierPayload,
    buildUpdateTierPayload,
    formatTierApiError,
    mapBackendTierToFrontend,
} from "@/lib/tiers/backend-mapper"
import {
    enrichTiersWithBankAccounts,
    getTierBankAccountService,
    mapBankAccountsToComptesBancaires,
} from "@/lib/tiers/tier-bank-accounts"
import { syncTierAddressBook } from "@/lib/tiers/tier-address-book"

function toArray<T = any>(v: any): T[] {
    if (Array.isArray(v)) return v as T[]
    if (v && typeof v === "object" && Array.isArray(v.content)) return v.content as T[]
    return []
}

interface TiersStore {
    tiers: Tier[]
    isLoading: boolean
    fetchTiers: (options?: { includeBankAccounts?: boolean }) => Promise<void>
    syncTierBankAccounts: (id: string, type: TierType) => Promise<void>
    addTier: (tier: Omit<Tier, "id" | "createdAt" | "updatedAt">) => Promise<void>
    updateTier: (id: string, updates: Partial<Tier>) => Promise<void>
    deleteTier: (id: string, type: Tier["type"]) => Promise<void>
    activateTier: (id: string, type: Tier["type"]) => Promise<void>
    deactivateTier: (id: string, type: Tier["type"]) => Promise<void>
    resendCredentials: (id: string, type: Tier["type"]) => Promise<void>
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
        client: ["read", "create", "update", "delete", "export"],
        fournisseur: ["read", "create", "update", "delete", "export"],
        commercial: ["read", "create", "update", "delete", "export"],
        prospect: ["read", "create", "update", "delete", "export"],
    },
}

export const useTiersStore = create<TiersStore>((set, get) => ({
    tiers: [],
    isLoading: false,
    currentUser: mockUser,
    isSchedulerOpen: false,
    schedulerTierId: null,

    openScheduler: (id) => set({ isSchedulerOpen: true, schedulerTierId: id || null }),
    closeScheduler: () => set({ isSchedulerOpen: false, schedulerTierId: null }),

    fetchTiers: async (options) => {
        const organizationId = await resolveOrganizationId()
        if (!organizationId) return

        set({ isLoading: true })
        try {
            const [customers, suppliers, agents, prospects] = await Promise.all([
                CustomerManagementService.getAllCustomers(organizationId).catch((e) => {
                    console.warn("fetch customers:", e)
                    return []
                }),
                SupplierManagementService.getAllSuppliers(organizationId).catch((e) => {
                    console.warn("fetch suppliers:", e)
                    return []
                }),
                SalesAgentManagementService.getAllAgents(organizationId).catch((e) => {
                    console.warn("fetch agents:", e)
                    return []
                }),
                ProspectManagementService.getAllProspects(organizationId).catch((e) => {
                    console.warn("fetch prospects:", e)
                    return []
                }),
            ])

            const mappedCustomers = toArray(customers).map((c) =>
                mapBackendTierToFrontend(c, "client") as TiersClient,
            )
            const mappedSuppliers = toArray(suppliers).map((s) =>
                mapBackendTierToFrontend(s, "fournisseur") as TiersFournisseur,
            )
            const mappedAgents = toArray(agents).map((a) =>
                mapBackendTierToFrontend(a, "commercial") as TiersCommercial,
            )
            const mappedProspects = toArray(prospects).map((p) =>
                mapBackendTierToFrontend(p, "prospect") as TiersProspect,
            )

            let tiers: Tier[] = [
                ...mappedCustomers,
                ...mappedSuppliers,
                ...mappedAgents,
                ...mappedProspects,
            ]
            if (options?.includeBankAccounts && tiers.length > 0) {
                tiers = await enrichTiersWithBankAccounts(tiers)
            }

            set({ tiers })
        } catch (error) {
            console.error("Error fetching tiers:", error)
        } finally {
            set({ isLoading: false })
        }
    },

    syncTierBankAccounts: async (id, type) => {
        const service = getTierBankAccountService(type)
        if (!service) return
        try {
            const accounts = await service.list(id)
            const comptesBancaires = mapBankAccountsToComptesBancaires(accounts)
            set((state) => ({
                tiers: state.tiers.map((t) =>
                    t.id === id ? ({ ...t, comptesBancaires, updatedAt: new Date() } as Tier) : t,
                ),
            }))
        } catch (error) {
            console.warn("syncTierBankAccounts:", error)
        }
    },

    addTier: async (tierData) => {
        const organizationId = await resolveOrganizationId()
        if (!organizationId) {
            throw new Error("Aucune organisation active. Veuillez vous connecter ou créer une organisation.")
        }
        try {
            const requestBody = buildCreateTierPayload(tierData as Record<string, any>, organizationId)
            let backendCreated: Record<string, any> | undefined

            if (tierData.type === "client") {
                backendCreated = await CustomerManagementService.createCustomer(organizationId, requestBody)
                if (tierData.isInternal && tierData.linkedMemberId && backendCreated?.id) {
                    backendCreated = await CustomerManagementService.linkEmployee(
                        backendCreated.id,
                        tierData.linkedMemberId,
                        organizationId,
                    )
                }
            } else if (tierData.type === "fournisseur") {
                backendCreated = await SupplierManagementService.createSupplier(organizationId, requestBody)
            } else if (tierData.type === "commercial") {
                backendCreated = await SalesAgentManagementService.createAgent(organizationId, requestBody)
            } else if (tierData.type === "prospect") {
                backendCreated = await ProspectManagementService.createProspect(organizationId, requestBody)
            }

            if (backendCreated?.id) {
                await syncTierAddressBook(backendCreated.id, tierData as Record<string, any>)
            }

            const newTier = mapBackendTierToFrontend(
                { ...backendCreated, ...tierData },
                tierData.type,
            ) as Tier

            set((state) => ({ tiers: [...state.tiers, newTier] }))
        } catch (error) {
            console.error("Error adding tier:", error)
            throw new Error(formatTierApiError(error))
        }
    },

    updateTier: async (id, updates) => {
        try {
            const state = get()
            const existingTier = state.tiers.find((t) => t.id === id)
            if (!existingTier) throw new Error("Tiers introuvable.")

            const keys = Object.keys(updates)
            if (keys.length === 1 && keys[0] === "accountingAccount" && updates.accountingAccount) {
                if (existingTier.type === "client") {
                    await CustomerManagementService.defineAccountingAccount3(id, updates.accountingAccount)
                } else if (existingTier.type === "fournisseur") {
                    await SupplierManagementService.defineAccountingAccount(id, updates.accountingAccount)
                } else if (existingTier.type === "commercial") {
                    await SalesAgentManagementService.defineAccountingAccount1(id, updates.accountingAccount)
                } else if (existingTier.type === "prospect") {
                    await ProspectManagementService.defineAccountingAccount2(id, updates.accountingAccount)
                }
            } else if (!keys.includes("comptesBancaires")) {
                const cleanUpdates = buildUpdateTierPayload(updates as Record<string, any>)
                if (existingTier.type === "client") {
                    await CustomerManagementService.updateCustomer(id, cleanUpdates)
                } else if (existingTier.type === "fournisseur") {
                    await SupplierManagementService.updateSupplier(id, cleanUpdates)
                } else if (existingTier.type === "commercial") {
                    await SalesAgentManagementService.updateAgent(id, cleanUpdates)
                } else if (existingTier.type === "prospect") {
                    await ProspectManagementService.updateProspect(id, cleanUpdates)
                }
            }

            set((state) => ({
                tiers: state.tiers.map((t) =>
                    t.id === id ? ({ ...t, ...updates, updatedAt: new Date() } as Tier) : t,
                ),
            }))
        } catch (error) {
            console.error("Error updating tier:", error)
            throw new Error(formatTierApiError(error))
        }
    },

    deleteTier: async (id, type) => {
        try {
            if (type === "client") {
                await CustomerManagementService.deleteCustomer(id)
            } else if (type === "fournisseur") {
                await SupplierManagementService.deleteSupplier(id)
            } else if (type === "commercial") {
                await SalesAgentManagementService.deleteSalesAgent(id)
            } else if (type === "prospect") {
                await ProspectManagementService.deleteProspect(id)
            }

            set((state) => ({
                tiers: state.tiers.filter((t) => t.id !== id),
            }))
        } catch (error) {
            console.error("Error deleting tier:", error)
            throw new Error(formatTierApiError(error))
        }
    },

    activateTier: async (id, type) => {
        try {
            if (type === "client") {
                await CustomerManagementService.activateCustomer(id)
            } else if (type === "fournisseur") {
                await SupplierManagementService.activateSupplier(id)
            } else if (type === "commercial") {
                await SalesAgentManagementService.activateAgent(id)
            } else if (type === "prospect") {
                await ProspectManagementService.activateProspect(id)
            }
            set((state) => ({
                tiers: state.tiers.map((t) =>
                    t.id === id ? ({ ...t, active: true, updatedAt: new Date() } as Tier) : t,
                ),
            }))
        } catch (error) {
            console.error("Error activating tier:", error)
            throw new Error(formatTierApiError(error))
        }
    },

    deactivateTier: async (id, type) => {
        try {
            if (type === "client") {
                await CustomerManagementService.deactivateCustomer(id)
            } else if (type === "fournisseur") {
                await SupplierManagementService.deactivateSupplier(id)
            } else if (type === "commercial") {
                await SalesAgentManagementService.deactivateAgent(id)
            } else if (type === "prospect") {
                await ProspectManagementService.deactivateProspect(id)
            }
            set((state) => ({
                tiers: state.tiers.map((t) =>
                    t.id === id ? ({ ...t, active: false, updatedAt: new Date() } as Tier) : t,
                ),
            }))
        } catch (error) {
            console.error("Error deactivating tier:", error)
            throw new Error(formatTierApiError(error))
        }
    },

    resendCredentials: async (id, type) => {
        try {
            if (type === "client") {
                await CustomerManagementService.resendCredentials(id)
            } else if (type === "fournisseur") {
                await SupplierManagementService.resendCredentials(id)
            } else if (type === "commercial") {
                await SalesAgentManagementService.resendCredentials(id)
            } else if (type === "prospect") {
                await ProspectManagementService.resendCredentials(id)
            }
        } catch (error: any) {
            const msg: string = error?.message ?? ""
            if (msg.toLowerCase().includes("portail") || msg.toLowerCase().includes("compte")) {
                throw new Error("Aucun compte portail pour ce tiers. Créez d'abord un accès via le menu portail.")
            }
            throw new Error(formatTierApiError(error))
        }
    },

    convertProspect: async (id) => {
        try {
            const customer = await ProspectManagementService.convertProspectToCustomer(id)
            set((state) => ({
                tiers: [
                    ...state.tiers.filter((t) => t.id !== id),
                    mapBackendTierToFrontend(customer, "client") as Tier,
                ],
            }))
        } catch (error) {
            console.error("Error converting prospect:", error)
            throw new Error(formatTierApiError(error))
        }
    },
}))

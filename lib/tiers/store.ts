import { create } from "zustand"
import { Tier, TiersClient, TiersFournisseur, TiersCommercial, TiersProspect, TiersUser, TierType } from "@/types/tiers"
import { CustomerManagementService } from "@/lib/services/CustomerManagementService"
import { SupplierManagementService } from "@/lib/services/SupplierManagementService"
import { SalesAgentManagementService } from "@/lib/services/SalesAgentManagementService"
import { ProspectManagementService } from "@/lib/services/ProspectManagementService"
import { resolveOrganizationId } from "@/lib/auth/resolve-org"
import { ensureApiSession } from "@/lib/auth/ensure-session"
import {
    buildCreateTierPayload,
    buildUpdateTierPayload,
    formatTierApiError,
    mapBackendTierToFrontend,
    mergeTierAfterUpdate,
} from "@/lib/tiers/backend-mapper"
import {
    enrichTiersWithBankAccounts,
    getTierBankAccountService,
    mapBankAccountsToComptesBancaires,
} from "@/lib/tiers/tier-bank-accounts"
import { syncTierAddressBook } from "@/lib/tiers/tier-address-book"
import { enrichTiersWithContacts, loadTierContactFields } from "@/lib/tiers/tier-contact"
import { autoAssignAccountingAccount } from "@/lib/tiers/accounting-account"

function toArray<T = any>(v: any): T[] {
    if (Array.isArray(v)) return v as T[]
    if (v && typeof v === "object" && Array.isArray(v.content)) return v.content as T[]
    return []
}

interface TiersStore {
    tiers: Tier[]
    isLoading: boolean
    fetchTiers: (options?: { includeBankAccounts?: boolean; includeContacts?: boolean }) => Promise<void>
    fetchTierDetail: (id: string, type: TierType) => Promise<void>
    hydrateTierContact: (id: string) => Promise<void>
    syncTierBankAccounts: (id: string, type: TierType) => Promise<void>
    addTier: (tier: Omit<Tier, "id" | "createdAt" | "updatedAt">) => Promise<void>
    updateTier: (id: string, updates: Partial<Tier>) => Promise<void>
    assignAccountingAccount: (id: string) => Promise<void>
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
        const session = await ensureApiSession()
        if (!session) return

        const organizationId = session.organizationId ?? (await resolveOrganizationId())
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
            if (options?.includeContacts !== false && tiers.length > 0) {
                tiers = await enrichTiersWithContacts(tiers)
            }

            set({ tiers })
        } catch (error) {
            console.error("Error fetching tiers:", error)
        } finally {
            set({ isLoading: false })
        }
    },

    fetchTierDetail: async (id, type) => {
        const session = await ensureApiSession()
        if (!session) return

        let raw: Record<string, any> | null = null
        try {
            if (type === "client") {
                raw = await CustomerManagementService.getCustomer(id)
            } else if (type === "fournisseur") {
                raw = await SupplierManagementService.getSupplier(id)
            } else if (type === "commercial") {
                raw = await SalesAgentManagementService.getAgent(id)
            } else if (type === "prospect") {
                raw = await ProspectManagementService.getProspect(id)
            }
        } catch (error) {
            console.warn("fetchTierDetail:", error)
            return
        }
        if (!raw) return

        const mapped = mapBackendTierToFrontend(raw, type) as Tier
        set((state) => {
            const exists = state.tiers.some((t) => t.id === id)
            // Preserve already-loaded bank accounts until sync completes
            const previous = state.tiers.find((t) => t.id === id)
            const merged = {
                ...mapped,
                ...(previous?.comptesBancaires?.length
                    ? { comptesBancaires: previous.comptesBancaires }
                    : {}),
            } as Tier
            return {
                tiers: exists
                    ? state.tiers.map((t) => (t.id === id ? merged : t))
                    : [...state.tiers, merged],
            }
        })

        await Promise.all([
            get().hydrateTierContact(id),
            get().syncTierBankAccounts(id, type),
        ])
    },

    hydrateTierContact: async (id) => {
        const existing = get().tiers.find((t) => t.id === id)
        if (!existing) return

        const contact = await loadTierContactFields(id)
        if (!contact.email && !contact.phoneNumber && !contact.fax) return

        set((state) => ({
            tiers: state.tiers.map((t) =>
                t.id === id
                    ? ({
                          ...t,
                          ...(contact.email ? { email: contact.email } : {}),
                          ...(contact.phoneNumber ? { phoneNumber: contact.phoneNumber } : {}),
                          ...(contact.fax ? { fax: contact.fax } : {}),
                      } as Tier)
                    : t,
            ),
        }))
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
        const session = await ensureApiSession()
        if (!session) {
            throw new Error("Session expirée ou incomplète. Reconnectez-vous.")
        }
        const organizationId = session.organizationId ?? (await resolveOrganizationId())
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

            if (backendCreated?.id && !newTier.accountingAccount) {
                try {
                    const { accountingAccount } = await autoAssignAccountingAccount(
                        {
                            ...newTier,
                            id: backendCreated.id,
                            partyId: backendCreated.partyId,
                            roles: backendCreated.roles,
                        },
                        organizationId,
                    )
                    if (accountingAccount) {
                        newTier.accountingAccount = accountingAccount
                    }
                } catch (e) {
                    console.warn("autoAssignAccountingAccount on create:", e)
                }
            }

            set((state) => ({ tiers: [...state.tiers, newTier] }))
        } catch (error) {
            console.error("Error adding tier:", error)
            throw new Error(formatTierApiError(error))
        }
    },

    updateTier: async (id, updates) => {
        try {
            const session = await ensureApiSession()
            if (!session) {
                throw new Error("Session expirée ou incomplète. Reconnectez-vous.")
            }

            const state = get()
            const existingTier = state.tiers.find((t) => t.id === id)
            if (!existingTier) throw new Error("Tiers introuvable.")

            const keys = Object.keys(updates)
            if (keys.length === 1 && keys[0] === "accountingAccount") {
                await get().assignAccountingAccount(id)
                return
            } else if (!keys.includes("comptesBancaires")) {
                const cleanUpdates = buildUpdateTierPayload(
                    existingTier as Record<string, any>,
                    existingTier.type,
                    updates as Record<string, any>,
                )
                let backendUpdated: Record<string, any> = {}
                if (existingTier.type === "client") {
                    backendUpdated = await CustomerManagementService.updateCustomer(id, cleanUpdates)
                } else if (existingTier.type === "fournisseur") {
                    backendUpdated = await SupplierManagementService.updateSupplier(id, cleanUpdates)
                } else if (existingTier.type === "commercial") {
                    backendUpdated = await SalesAgentManagementService.updateAgent(id, cleanUpdates)
                } else if (existingTier.type === "prospect") {
                    backendUpdated = await ProspectManagementService.updateProspect(id, cleanUpdates)
                }

                await syncTierAddressBook(id, {
                    ...(existingTier as Record<string, any>),
                    ...(updates as Record<string, any>),
                }).catch((e) => console.warn("syncTierAddressBook on update:", e))

                const merged = mergeTierAfterUpdate(
                    existingTier as Record<string, any>,
                    updates as Record<string, any>,
                    backendUpdated,
                    existingTier.type,
                )
                set((state) => ({
                    tiers: state.tiers.map((t) => (t.id === id ? merged : t)),
                }))
                return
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

    assignAccountingAccount: async (id) => {
        try {
            const session = await ensureApiSession()
            if (!session) {
                throw new Error("Session expirée ou incomplète. Reconnectez-vous.")
            }

            const organizationId = session.organizationId ?? (await resolveOrganizationId())
            if (!organizationId) {
                throw new Error("Aucune organisation active.")
            }

            const existingTier = get().tiers.find((t) => t.id === id)
            if (!existingTier) throw new Error("Tiers introuvable.")

            const { accountingAccount, raw } = await autoAssignAccountingAccount(
                existingTier,
                organizationId,
            )

            const merged = mapBackendTierToFrontend(raw, existingTier.type) as Tier
            set((state) => ({
                tiers: state.tiers.map((t) =>
                    t.id === id
                        ? ({
                              ...t,
                              ...merged,
                              accountingAccount: accountingAccount || merged.accountingAccount,
                              updatedAt: new Date(),
                          } as Tier)
                        : t,
                ),
            }))
        } catch (error) {
            console.error("Error assigning accounting account:", error)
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
        const session = await ensureApiSession()
        if (!session) {
            throw new Error("Session expirée ou incomplète. Reconnectez-vous pour renvoyer les identifiants.")
        }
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
            if (msg.includes("TENANT_CONTEXT") || msg.toLowerCase().includes("x-tenant-id")) {
                throw new Error("Contexte tenant manquant. Déconnectez-vous puis reconnectez-vous.")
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

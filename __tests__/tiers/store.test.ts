import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useTiersStore } from '@/lib/tiers/store'

// ── Mocks ─────────────────────────────────────────────────────────────────────
// vi.mock factories are hoisted — no external variables allowed inside them.

vi.mock('@/lib/stores/auth.store', () => ({
    getStoredOrganizationId: () => 'org-test-123',
    getStoredToken: () => 'jwt-test-token',
}))

vi.mock('@/lib/services/CustomerManagementService', () => ({
    CustomerManagementService: {
        getAllCustomers: vi.fn().mockResolvedValue([
            { id: 'c1', name: 'Client Alpha', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
        ]),
        createCustomer: vi.fn().mockResolvedValue(
            { id: 'c1', name: 'Client Alpha', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        updateCustomer: vi.fn().mockResolvedValue(
            { id: 'c1', name: 'Client Alpha Updated', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        deleteCustomer: vi.fn().mockResolvedValue(undefined),
        defineAccountingAccount3: vi.fn().mockResolvedValue(undefined),
    },
}))

vi.mock('@/lib/services/SupplierManagementService', () => ({
    SupplierManagementService: {
        getAllSuppliers: vi.fn().mockResolvedValue([
            { id: 's1', name: 'Fournisseur Beta', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
        ]),
        createSupplier: vi.fn().mockResolvedValue(
            { id: 's1', name: 'Fournisseur Beta', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        updateSupplier: vi.fn().mockResolvedValue(
            { id: 's1', name: 'Fournisseur Beta Updated', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        deleteSupplier: vi.fn().mockResolvedValue(undefined),
        defineAccountingAccount: vi.fn().mockResolvedValue(undefined),
    },
}))

vi.mock('@/lib/services/SalesAgentManagementService', () => ({
    SalesAgentManagementService: {
        getAllAgents: vi.fn().mockResolvedValue([
            { id: 'a1', name: 'Commercial Gamma', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
        ]),
        createAgent: vi.fn().mockResolvedValue(
            { id: 'a1', name: 'Commercial Gamma', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        updateAgent: vi.fn().mockResolvedValue(
            { id: 'a1', name: 'Commercial Gamma Updated', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        deleteSalesAgent: vi.fn().mockResolvedValue(undefined),
        defineAccountingAccount1: vi.fn().mockResolvedValue(undefined),
    },
}))

vi.mock('@/lib/services/ProspectManagementService', () => ({
    ProspectManagementService: {
        getAllProspects: vi.fn().mockResolvedValue([
            { id: 'p1', name: 'Prospect Delta', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
        ]),
        createProspect: vi.fn().mockResolvedValue(
            { id: 'p1', name: 'Prospect Delta', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        updateProspect: vi.fn().mockResolvedValue(
            { id: 'p1', name: 'Prospect Delta Updated', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        deleteProspect: vi.fn().mockResolvedValue(undefined),
        defineAccountingAccount2: vi.fn().mockResolvedValue(undefined),
    },
}))

// Mock global fetch (used by generateAccountingCode)
global.fetch = vi.fn()

// ── Helpers ───────────────────────────────────────────────────────────────────

function resetStore() {
    useTiersStore.setState({ tiers: [], isLoading: false })
}

function mockAccountingApi(code: string | null) {
    if (code === null) {
        ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
            ok: false,
            text: () => Promise.resolve(''),
        } as unknown as Response)
    } else {
        ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
            ok: true,
            text: () => Promise.resolve(JSON.stringify({ code })),
        } as unknown as Response)
    }
}

// ── fetchTiers ────────────────────────────────────────────────────────────────

describe('fetchTiers', () => {
    beforeEach(resetStore)

    it('charge les 4 types de tiers dans le store', async () => {
        await useTiersStore.getState().fetchTiers()
        expect(useTiersStore.getState().tiers).toHaveLength(4)
    })

    it('mappe correctement le type de chaque tiers', async () => {
        await useTiersStore.getState().fetchTiers()
        const tiers = useTiersStore.getState().tiers
        expect(tiers.find(t => t.type === 'client')?.name).toBe('Client Alpha')
        expect(tiers.find(t => t.type === 'fournisseur')?.name).toBe('Fournisseur Beta')
        expect(tiers.find(t => t.type === 'commercial')?.name).toBe('Commercial Gamma')
        expect(tiers.find(t => t.type === 'prospect')?.name).toBe('Prospect Delta')
    })

    it('remet isLoading à false après le chargement', async () => {
        await useTiersStore.getState().fetchTiers()
        expect(useTiersStore.getState().isLoading).toBe(false)
    })
})

// ── addTier – client ──────────────────────────────────────────────────────────

describe('addTier – client', () => {
    beforeEach(resetStore)

    it('ajoute le client dans le store', async () => {
        mockAccountingApi('411001')
        await useTiersStore.getState().addTier({ type: 'client', name: 'Client Alpha', active: true } as any)
        const tiers = useTiersStore.getState().tiers
        expect(tiers).toHaveLength(1)
        expect(tiers[0].type).toBe('client')
        expect(tiers[0].name).toBe('Client Alpha')
    })

    it('affecte le code comptable auto-généré', async () => {
        mockAccountingApi('411001')
        await useTiersStore.getState().addTier({ type: 'client', name: 'Client Alpha', active: true } as any)
        expect(useTiersStore.getState().tiers[0].accountingAccount).toBe('411001')
    })

    it("n'échoue pas si l'API comptable est indisponible", async () => {
        mockAccountingApi(null)
        await useTiersStore.getState().addTier({ type: 'client', name: 'Client Alpha', active: true } as any)
        expect(useTiersStore.getState().tiers).toHaveLength(1)
        expect(useTiersStore.getState().tiers[0].accountingAccount).toBeUndefined()
    })
})

// ── addTier – fournisseur ──────────────────────────────────────────────────────

describe('addTier – fournisseur', () => {
    beforeEach(resetStore)

    it('ajoute le fournisseur dans le store', async () => {
        mockAccountingApi('401001')
        await useTiersStore.getState().addTier({ type: 'fournisseur', name: 'Fournisseur Beta', active: true } as any)
        const tiers = useTiersStore.getState().tiers
        expect(tiers).toHaveLength(1)
        expect(tiers[0].type).toBe('fournisseur')
    })

    it('affecte le code comptable 401xxx', async () => {
        mockAccountingApi('401001')
        await useTiersStore.getState().addTier({ type: 'fournisseur', name: 'Fournisseur Beta', active: true } as any)
        expect(useTiersStore.getState().tiers[0].accountingAccount).toBe('401001')
    })
})

// ── addTier – commercial ───────────────────────────────────────────────────────

describe('addTier – commercial', () => {
    beforeEach(resetStore)

    it('ajoute le commercial dans le store', async () => {
        mockAccountingApi('421001')
        await useTiersStore.getState().addTier({ type: 'commercial', name: 'Commercial Gamma', active: true } as any)
        const tiers = useTiersStore.getState().tiers
        expect(tiers).toHaveLength(1)
        expect(tiers[0].type).toBe('commercial')
    })

    it('affecte le code comptable 421xxx', async () => {
        mockAccountingApi('421001')
        await useTiersStore.getState().addTier({ type: 'commercial', name: 'Commercial Gamma', active: true } as any)
        expect(useTiersStore.getState().tiers[0].accountingAccount).toBe('421001')
    })
})

// ── addTier – prospect ─────────────────────────────────────────────────────────

describe('addTier – prospect', () => {
    beforeEach(resetStore)

    it('ajoute le prospect dans le store', async () => {
        mockAccountingApi('469001')
        await useTiersStore.getState().addTier({ type: 'prospect', name: 'Prospect Delta', active: true } as any)
        const tiers = useTiersStore.getState().tiers
        expect(tiers).toHaveLength(1)
        expect(tiers[0].type).toBe('prospect')
    })

    it('affecte le code comptable 469xxx', async () => {
        mockAccountingApi('469001')
        await useTiersStore.getState().addTier({ type: 'prospect', name: 'Prospect Delta', active: true } as any)
        expect(useTiersStore.getState().tiers[0].accountingAccount).toBe('469001')
    })
})

// ── updateTier – mise à jour générale ─────────────────────────────────────────

describe('updateTier – mise à jour générale', () => {
    beforeEach(async () => {
        resetStore()
        await useTiersStore.getState().fetchTiers()
    })

    it('met à jour le nom du client', async () => {
        await useTiersStore.getState().updateTier('c1', { name: 'Client Alpha Updated' })
        expect(useTiersStore.getState().tiers.find(t => t.id === 'c1')?.name).toBe('Client Alpha Updated')
    })

    it('met à jour le nom du fournisseur', async () => {
        await useTiersStore.getState().updateTier('s1', { name: 'Fournisseur Beta Updated' })
        expect(useTiersStore.getState().tiers.find(t => t.id === 's1')?.name).toBe('Fournisseur Beta Updated')
    })

    it('met à jour le nom du commercial', async () => {
        await useTiersStore.getState().updateTier('a1', { name: 'Commercial Gamma Updated' })
        expect(useTiersStore.getState().tiers.find(t => t.id === 'a1')?.name).toBe('Commercial Gamma Updated')
    })

    it('met à jour le nom du prospect', async () => {
        await useTiersStore.getState().updateTier('p1', { name: 'Prospect Delta Updated' })
        expect(useTiersStore.getState().tiers.find(t => t.id === 'p1')?.name).toBe('Prospect Delta Updated')
    })

    it("lève une erreur si le tiers est introuvable", async () => {
        await expect(
            useTiersStore.getState().updateTier('inexistant', { name: 'Ghost' })
        ).rejects.toThrow('Tier not found')
    })
})

// ── updateTier – compte comptable uniquement ───────────────────────────────────

describe('updateTier – accountingAccount', () => {
    beforeEach(async () => {
        resetStore()
        await useTiersStore.getState().fetchTiers()
    })

    it('met à jour le compte comptable du client', async () => {
        await useTiersStore.getState().updateTier('c1', { accountingAccount: '411099' })
        expect(useTiersStore.getState().tiers.find(t => t.id === 'c1')?.accountingAccount).toBe('411099')
    })

    it('met à jour le compte comptable du fournisseur', async () => {
        await useTiersStore.getState().updateTier('s1', { accountingAccount: '401099' })
        expect(useTiersStore.getState().tiers.find(t => t.id === 's1')?.accountingAccount).toBe('401099')
    })

    it('met à jour le compte comptable du commercial', async () => {
        await useTiersStore.getState().updateTier('a1', { accountingAccount: '421099' })
        expect(useTiersStore.getState().tiers.find(t => t.id === 'a1')?.accountingAccount).toBe('421099')
    })

    it('met à jour le compte comptable du prospect', async () => {
        await useTiersStore.getState().updateTier('p1', { accountingAccount: '469099' })
        expect(useTiersStore.getState().tiers.find(t => t.id === 'p1')?.accountingAccount).toBe('469099')
    })
})

// ── deleteTier ─────────────────────────────────────────────────────────────────

describe('deleteTier', () => {
    beforeEach(async () => {
        resetStore()
        await useTiersStore.getState().fetchTiers()
    })

    it('supprime le client du store', async () => {
        await useTiersStore.getState().deleteTier('c1', 'client')
        expect(useTiersStore.getState().tiers.find(t => t.id === 'c1')).toBeUndefined()
    })

    it('supprime le fournisseur du store', async () => {
        await useTiersStore.getState().deleteTier('s1', 'fournisseur')
        expect(useTiersStore.getState().tiers.find(t => t.id === 's1')).toBeUndefined()
    })

    it('supprime le commercial du store', async () => {
        await useTiersStore.getState().deleteTier('a1', 'commercial')
        expect(useTiersStore.getState().tiers.find(t => t.id === 'a1')).toBeUndefined()
    })

    it('supprime le prospect du store', async () => {
        await useTiersStore.getState().deleteTier('p1', 'prospect')
        expect(useTiersStore.getState().tiers.find(t => t.id === 'p1')).toBeUndefined()
    })

    it('laisse les 3 autres tiers intacts après une suppression', async () => {
        await useTiersStore.getState().deleteTier('c1', 'client')
        expect(useTiersStore.getState().tiers).toHaveLength(3)
    })
})

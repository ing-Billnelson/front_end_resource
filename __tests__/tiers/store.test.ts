import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useTiersStore } from '@/lib/tiers/store'

vi.mock('@/lib/auth/resolve-org', () => ({
    resolveOrganizationId: vi.fn().mockResolvedValue('org-test-123'),
}))

vi.mock('@/lib/auth/ensure-session', () => ({
    ensureApiSession: vi.fn().mockResolvedValue({
        token: 'tok',
        tenantId: 'tenant-1',
        organizationId: 'org-test-123',
    }),
    prepareOpenApiAuth: vi.fn().mockResolvedValue(undefined),
    buildApiSessionHeaders: vi.fn().mockResolvedValue({
        Authorization: 'Bearer tok',
        'X-Tenant-Id': 'tenant-1',
        'X-Organization-Id': 'org-test-123',
    }),
}))

vi.mock('@/lib/tiers/accounting-account', () => ({
    autoAssignAccountingAccount: vi.fn(),
}))

vi.mock('@/lib/tiers/tier-contact', () => ({
    enrichTiersWithContacts: vi.fn((tiers: unknown[]) => Promise.resolve(tiers)),
    hydrateTierWithContact: vi.fn((tier) => Promise.resolve(tier)),
    upsertTierPrimaryContact: vi.fn().mockResolvedValue(true),
    loadTierContactFields: vi.fn().mockResolvedValue({}),
}))

vi.mock('@/lib/services/CustomerManagementService', () => ({
    CustomerManagementService: {
        getAllCustomers: vi.fn().mockResolvedValue([
            { id: 'c1', displayName: 'Client Alpha', code: 'CLI-001', roles: ['CUSTOMER'], createdAt: '2024-01-01', updatedAt: '2024-01-01' },
        ]),
        getCustomer: vi.fn().mockResolvedValue({ id: 'c1', partyId: 'party-1', roles: ['CUSTOMER'] }),
        createCustomer: vi.fn().mockResolvedValue(
            { id: 'c1', displayName: 'Client Alpha', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        updateCustomer: vi.fn().mockResolvedValue(
            { id: 'c1', displayName: 'Client Alpha Updated', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        deleteCustomer: vi.fn().mockResolvedValue(undefined),
        defineAccountingAccount3: vi.fn().mockResolvedValue(undefined),
        linkEmployee: vi.fn().mockResolvedValue(
            { id: 'c1', displayName: 'Client Alpha', isInternal: true, linkedMemberId: 'm1' }
        ),
    },
}))

vi.mock('@/lib/services/SupplierManagementService', () => ({
    SupplierManagementService: {
        getAllSuppliers: vi.fn().mockResolvedValue([
            { id: 's1', displayName: 'Fournisseur Beta', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
        ]),
        createSupplier: vi.fn().mockResolvedValue(
            { id: 's1', displayName: 'Fournisseur Beta', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        updateSupplier: vi.fn().mockResolvedValue(
            { id: 's1', displayName: 'Fournisseur Beta Updated', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        deleteSupplier: vi.fn().mockResolvedValue(undefined),
        defineAccountingAccount: vi.fn().mockResolvedValue(undefined),
    },
}))

vi.mock('@/lib/services/SalesAgentManagementService', () => ({
    SalesAgentManagementService: {
        getAllAgents: vi.fn().mockResolvedValue([
            { id: 'a1', displayName: 'Commercial Gamma', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
        ]),
        createAgent: vi.fn().mockResolvedValue(
            { id: 'a1', displayName: 'Commercial Gamma', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        updateAgent: vi.fn().mockResolvedValue(
            { id: 'a1', displayName: 'Commercial Gamma Updated', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        deleteSalesAgent: vi.fn().mockResolvedValue(undefined),
        defineAccountingAccount1: vi.fn().mockResolvedValue(undefined),
    },
}))

vi.mock('@/lib/services/ProspectManagementService', () => ({
    ProspectManagementService: {
        getAllProspects: vi.fn().mockResolvedValue([
            { id: 'p1', displayName: 'Prospect Delta', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
        ]),
        createProspect: vi.fn().mockResolvedValue(
            { id: 'p1', displayName: 'Prospect Delta', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        updateProspect: vi.fn().mockResolvedValue(
            { id: 'p1', displayName: 'Prospect Delta Updated', createdAt: '2024-01-01', updatedAt: '2024-01-01' }
        ),
        deleteProspect: vi.fn().mockResolvedValue(undefined),
        defineAccountingAccount2: vi.fn().mockResolvedValue(undefined),
    },
}))

function resetStore() {
    useTiersStore.setState({ tiers: [], isLoading: false })
}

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

describe('addTier – client', () => {
    beforeEach(resetStore)

    it('ajoute le client dans le store', async () => {
        await useTiersStore.getState().addTier({ type: 'client', name: 'Client Alpha', active: true, email: '', phoneNumber: '', address: '', postalCode: '', city: '' } as any)
        const tiers = useTiersStore.getState().tiers
        expect(tiers).toHaveLength(1)
        expect(tiers[0].type).toBe('client')
        expect(tiers[0].name).toBe('Client Alpha')
    })

    it('lie un employé interne après création', async () => {
        const { CustomerManagementService } = await import('@/lib/services/CustomerManagementService')
        await useTiersStore.getState().addTier({
            type: 'client',
            name: 'Client Interne',
            active: true,
            isInternal: true,
            linkedMemberId: 'm1',
            email: '',
            phoneNumber: '',
            address: '',
            postalCode: '',
            city: '',
        } as any)
        expect(CustomerManagementService.linkEmployee).toHaveBeenCalledWith('c1', 'm1', 'org-test-123')
    })
})

describe('addTier – fournisseur', () => {
    beforeEach(resetStore)

    it('ajoute le fournisseur dans le store', async () => {
        await useTiersStore.getState().addTier({ type: 'fournisseur', name: 'Fournisseur Beta', active: true, email: '', phoneNumber: '', address: '', postalCode: '', city: '' } as any)
        expect(useTiersStore.getState().tiers[0].type).toBe('fournisseur')
    })
})

describe('addTier – commercial', () => {
    beforeEach(resetStore)

    it('ajoute le commercial dans le store', async () => {
        await useTiersStore.getState().addTier({ type: 'commercial', name: 'Commercial Gamma', active: true, email: '', phoneNumber: '', address: '', postalCode: '', city: '' } as any)
        expect(useTiersStore.getState().tiers[0].type).toBe('commercial')
    })
})

describe('addTier – prospect', () => {
    beforeEach(resetStore)

    it('ajoute le prospect dans le store', async () => {
        await useTiersStore.getState().addTier({ type: 'prospect', name: 'Prospect Delta', active: true, email: '', phoneNumber: '', address: '', postalCode: '', city: '' } as any)
        expect(useTiersStore.getState().tiers[0].type).toBe('prospect')
    })
})

describe('updateTier – mise à jour générale', () => {
    beforeEach(async () => {
        resetStore()
        await useTiersStore.getState().fetchTiers()
    })

    it('met à jour le nom du client', async () => {
        await useTiersStore.getState().updateTier('c1', { name: 'Client Alpha Updated' })
        expect(useTiersStore.getState().tiers.find(t => t.id === 'c1')?.name).toBe('Client Alpha Updated')
        const { CustomerManagementService } = await import('@/lib/services/CustomerManagementService')
        expect(CustomerManagementService.updateCustomer).toHaveBeenCalledWith(
            'c1',
            expect.objectContaining({
                code: expect.any(String),
                name: 'Client Alpha Updated',
                roles: expect.arrayContaining(['CUSTOMER']),
            }),
        )
    })

    it("lève une erreur si le tiers est introuvable", async () => {
        await expect(
            useTiersStore.getState().updateTier('inexistant', { name: 'Ghost' })
        ).rejects.toThrow('Tiers introuvable')
    })
})

describe('updateTier – accountingAccount', () => {
    beforeEach(async () => {
        resetStore()
        await useTiersStore.getState().fetchTiers()
    })

    it('délègue au backend pour générer le compte comptable', async () => {
        const { autoAssignAccountingAccount } = await import('@/lib/tiers/accounting-account')
        vi.mocked(autoAssignAccountingAccount).mockResolvedValue({
            accountingAccount: '411100',
            raw: { id: 'c1', accountingAccount: '411100', displayName: 'Client Alpha' },
        })

        await useTiersStore.getState().assignAccountingAccount('c1')
        expect(autoAssignAccountingAccount).toHaveBeenCalled()
        expect(useTiersStore.getState().tiers.find(t => t.id === 'c1')?.accountingAccount).toBe('411100')
    })
})

describe('deleteTier', () => {
    beforeEach(async () => {
        resetStore()
        await useTiersStore.getState().fetchTiers()
    })

    it('supprime le client du store', async () => {
        await useTiersStore.getState().deleteTier('c1', 'client')
        expect(useTiersStore.getState().tiers.find(t => t.id === 'c1')).toBeUndefined()
    })

    it('laisse les 3 autres tiers intacts après une suppression', async () => {
        await useTiersStore.getState().deleteTier('c1', 'client')
        expect(useTiersStore.getState().tiers).toHaveLength(3)
    })
})

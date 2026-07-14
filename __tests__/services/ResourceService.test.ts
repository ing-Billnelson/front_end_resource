import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ResourceService } from '@/lib/services/ResourceService';
import { ResourceControllerService } from '@/lib/generated/services/ResourceControllerService';

// Mock resolveOrganizationId
vi.mock('@/lib/auth/resolve-org', () => ({
    resolveOrganizationId: vi.fn().mockResolvedValue('test-org-123'),
}));

// Mock ResourceControllerService
vi.mock('@/lib/generated/services/ResourceControllerService', () => ({
    ResourceControllerService: {
        listResources: vi.fn().mockResolvedValue({ success: true, data: [] }),
        getResource: vi.fn(),
        registerResource: vi.fn(),
        assignResource: vi.fn(),
        unassignResource: vi.fn(),
        recordMaintenance: vi.fn(),
        recordLocationObservation: vi.fn(),
        recordNetworkObservation: vi.fn(),
        disposeResource: vi.fn(),
        listAssignments1: vi.fn(),
        listMaintenance: vi.fn(),
        listLocationObservations: vi.fn(),
        listNetworkObservations: vi.fn(),
        searchResources: vi.fn(),
    },
}));

describe('ResourceService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should list resources for resolved organization ID', async () => {
        await ResourceService.getResources({ category: 'IT', status: 'OPERATIONAL' });

        expect(ResourceControllerService.listResources).toHaveBeenCalledWith({
            organizationId: 'test-org-123',
            agencyId: undefined,
            category: 'IT',
            status: 'OPERATIONAL',
        });
    });

    it('should fetch single resource details by id', async () => {
        const mockRes = { id: 'res-1' };
        vi.mocked(ResourceControllerService.getResource).mockResolvedValueOnce({ success: true, data: mockRes } as any);

        const result = await ResourceService.getResourceById('res-1');

        expect(ResourceControllerService.getResource).toHaveBeenCalledWith({ resourceId: 'res-1' });
        expect(result).toEqual(mockRes);
    });

    it('should register a new resource', async () => {
        const freshPayload = {
            resourceCode: 'CODE-IT-01',
            name: 'Laptop Dell',
            category: 'IT',
            serialNumber: 'SR-12345',
            agencyId: 'agency-789',
            latitude: 48.8566,
            longitude: 2.3522,
        };
        await ResourceService.createResource(freshPayload);

        expect(ResourceControllerService.registerResource).toHaveBeenCalledWith({
            requestBody: {
                organizationId: 'test-org-123',
                ...freshPayload,
            },
        });
    });

    it('should record assignment for an assignee', async () => {
        await ResourceService.assignResource('res-1', 'USER', 'user-abc');

        expect(ResourceControllerService.assignResource).toHaveBeenCalledWith({
            resourceId: 'res-1',
            requestBody: {
                assigneeType: 'USER',
                assigneeId: 'user-abc',
            },
        });
    });

    it('should transition resource to maintenance', async () => {
        await ResourceService.startMaintenance('res-1', {
            maintenanceType: 'PREVENTIVE',
            description: 'Routine checkup',
        });

        expect(ResourceControllerService.recordMaintenance).toHaveBeenCalledWith({
            resourceId: 'res-1',
            requestBody: {
                maintenanceType: 'PREVENTIVE',
                description: 'Routine checkup',
                status: 'IN_PROGRESS',
            },
        });
    });
});

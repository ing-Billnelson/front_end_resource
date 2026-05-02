import { describe, it, expect, vi } from 'vitest';
import { CustomerManagementService } from '@/lib/services/CustomerManagementService';
import { OrganizationsService } from '@/lib/services/OrganizationsService';
import { BusinessActorsService } from '@/lib/services/BusinessActorsService';
import { EmployeesRbacService } from '@/lib/services/EmployeesRbacService';
import { CrmActionsService } from '@/lib/services/CrmActionsService';
import { request as __request } from '@/lib/core/request';

vi.mock('@/lib/core/request', () => ({
    request: vi.fn().mockResolvedValue({}),
}));

describe('Frontend Compliance with Audit', () => {
    
    it('CustomerManagementService.getAllCustomers should include pagination and filters', async () => {
        await CustomerManagementService.getAllCustomers('tenant-1', 'search-term', true, 'Douala', 'IT', 'PREMIUM', 'WEB', 1, 20);
        expect(__request).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            method: 'GET',
            url: '/api/v1/customers',
            query: expect.objectContaining({
                search: 'search-term',
                active: true,
                city: 'Douala',
                businessSector: 'IT',
                segment: 'PREMIUM',
                acquisitionChannel: 'WEB',
                page: 1,
                size: 20
            })
        }));
    });

    it('EmployeesRbacService.getEmployees should include pagination and filters', async () => {
        await EmployeesRbacService.getEmployees('john', 'agency-1', true, 'role-1', 'FULL_TIME', 0, 10);
        expect(__request).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            method: 'GET',
            url: '/api/v1/employees',
            query: expect.objectContaining({
                search: 'john',
                agencyId: 'agency-1',
                active: true,
                roleId: 'role-1',
                employmentType: 'FULL_TIME',
                page: 0,
                size: 10
            })
        }));
    });

    it('OrganizationsService.updateOrganization should use PATCH and CreateOrganizationRequest', async () => {
        const updateData = { websiteUrl: 'https://test.com', ceoName: 'CEO Name' };
        await OrganizationsService.updateOrganization('org-1', updateData as any);
        expect(__request).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            method: 'PATCH',
            url: '/organizations/{id}',
            body: updateData
        }));
    });

    it('CrmActionsService should be available for CRM operations', async () => {
        expect(CrmActionsService.list).toBeDefined();
        expect(CrmActionsService.create1).toBeDefined();
        expect(CrmActionsService.update1).toBeDefined();
        expect(CrmActionsService.delete1).toBeDefined();
    });

    it('BusinessActorsService.updateMyProfile should accept photoId', async () => {
        const profileUpdate = { photoId: 'photo-uuid-123' };
        await BusinessActorsService.updateMyProfile(profileUpdate);
        expect(__request).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            method: 'PUT',
            url: '/api/v1/actors/me',
            body: profileUpdate
        }));
    });
});

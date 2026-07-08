import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CustomerManagementService } from '@/lib/services/CustomerManagementService';
import { OrganizationsService } from '@/lib/services/OrganizationsService';
import { BusinessActorsService } from '@/lib/services/BusinessActorsService';
import { EmployeesRbacService } from '@/lib/services/EmployeesRbacService';
import { CrmActionsService } from '@/lib/services/CrmActionsService';

const generatedRequestMock = vi.hoisted(() => vi.fn().mockResolvedValue({}));
const coreRequestMock = vi.hoisted(() => vi.fn().mockResolvedValue({}));

vi.mock('@/lib/generated/core/request', () => ({
    request: generatedRequestMock,
}));

vi.mock('@/lib/core/request', () => ({
    request: coreRequestMock,
}));

describe('Frontend Compliance with Audit', () => {
    beforeEach(() => {
        generatedRequestMock.mockClear();
        coreRequestMock.mockClear();
    });
    
    it('CustomerManagementService.getAllCustomers should fetch all customers', async () => {
        await CustomerManagementService.getAllCustomers('tenant-1', 1, 20);
        expect(generatedRequestMock).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            method: 'GET',
            url: '/api/customers',
            query: expect.objectContaining({
                organizationId: 'tenant-1',
            })
        }));
    });

    it('EmployeesRbacService.getEmployees should include pagination and filters', async () => {
        await EmployeesRbacService.getEmployees('john', 'agency-1', true, 'role-1', 'FULL_TIME', 0, 10);
        expect(coreRequestMock).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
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
        expect(generatedRequestMock).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            method: 'PATCH',
            url: '/api/organizations/{organizationId}',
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
        expect(generatedRequestMock).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            method: 'PUT',
            url: '/api/actors/me',
            body: profileUpdate
        }));
    });
});

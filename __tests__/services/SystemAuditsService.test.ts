import { describe, it, expect, vi } from 'vitest';
import { SystemAuditsService } from '@/lib/services/SystemAuditsService';
import { OpenAPI } from '@/lib/core/OpenAPI';
import { request as __request } from '@/lib/core/request';

vi.mock('@/lib/core/request', () => ({
    request: vi.fn().mockResolvedValue([]),
}));

describe('SystemAuditsService', () => {
    it('should pass limit and entityType query parameters to getOrganizationActivity', async () => {
        const mockLimit = 20;
        const mockEntityType = 'CUSTOMER';

        await SystemAuditsService.getOrganizationActivity(mockLimit, mockEntityType);

        expect(__request).toHaveBeenCalledWith(OpenAPI, {
            method: 'GET',
            url: '/system-audits/organization',
            query: {
                limit: mockLimit,
                entityType: mockEntityType,
            },
        });
    });

    it('should use default limit and no entityType when not provided', async () => {
        await SystemAuditsService.getOrganizationActivity();

        expect(__request).toHaveBeenCalledWith(OpenAPI, {
            method: 'GET',
            url: '/system-audits/organization',
            query: {
                limit: 50,
                entityType: undefined,
            },
        });
    });
});

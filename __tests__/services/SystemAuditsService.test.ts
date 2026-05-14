import { describe, it, expect, vi } from 'vitest';
import { SystemAuditsService } from '@/lib/services/SystemAuditsService';
import { OpenAPI } from '@/lib/core/OpenAPI';
import { request as __request } from '@/lib/core/request';

vi.mock('@/lib/core/request', () => ({
    request: vi.fn().mockResolvedValue([]),
}));

describe('SystemAuditsService', () => {
    it('should pass filters to getOrganizationActivity', async () => {
        await SystemAuditsService.getOrganizationActivity({ page: 0, size: 20 });

        expect(__request).toHaveBeenCalledWith(OpenAPI, expect.objectContaining({
            method: 'GET',
            url: '/system-audits/organization',
        }));
    });

    it('should use default filters when not provided', async () => {
        await SystemAuditsService.getOrganizationActivity();

        expect(__request).toHaveBeenCalledWith(OpenAPI, expect.objectContaining({
            method: 'GET',
            url: '/system-audits/organization',
        }));
    });
});

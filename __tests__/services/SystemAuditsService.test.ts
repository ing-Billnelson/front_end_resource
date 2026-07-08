import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SystemAuditsService } from '@/lib/services/SystemAuditsService';

const requestMock = vi.hoisted(() => vi.fn().mockResolvedValue([]));
vi.mock('@/lib/generated/core/request', () => ({
    request: requestMock,
}));

describe('SystemAuditsService', () => {
    beforeEach(() => {
        requestMock.mockClear();
    });

    it('should pass filters to getOrganizationActivity', async () => {
        await SystemAuditsService.getOrganizationActivity({ page: 0, size: 20 });

        expect(requestMock).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            method: 'GET',
            url: '/api/administration/audit',
            query: expect.objectContaining({ limit: 20 }),
        }));
    });

    it('should use default filters when not provided', async () => {
        await SystemAuditsService.getOrganizationActivity();

        expect(requestMock).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            method: 'GET',
            url: '/api/administration/audit',
            query: expect.objectContaining({ limit: 100 }),
        }));
    });
});

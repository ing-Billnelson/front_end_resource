/**
 * Organizations facade — adapter over the new `organization-controller` (`/api/organizations`).
 * Keeps the legacy method names used by the company settings page.
 */
import { OrganizationControllerService } from "@/lib/generated";
import { unwrap } from "@/lib/api-envelope";
import { getStoredOrganizationId } from "@/lib/stores/auth.store";

const pick = <T>(p: PromiseLike<any>): Promise<T> => Promise.resolve(p).then((r) => unwrap<T>(r));

export class OrganizationsService {
    /**
     * Lists organizations the user belongs to.
     * Strategy:
     *   1. GET /api/organizations/my (may return 403 without X-Tenant-Id)
     *   2. GET /api/organizations/{id} by known organizationId (fallback)
     * Throws if both fail with FORBIDDEN (auth issue, not "no org").
     */
    static async getMyOrganizations(): Promise<any[]> {
        const isForbidden = (e: any) =>
            e?.status === 403 ||
            e?.body?.errorCode === 'FORBIDDEN' ||
            e?.response?.status === 403;

        let forbiddenError: any = null;

        // 1. Try the listing endpoint
        try {
            const list = await pick<any[]>(OrganizationControllerService.listMyOrganizations());
            if (Array.isArray(list)) return list; // includes empty array = legitimately no orgs
        } catch (e: any) {
            if (isForbidden(e)) forbiddenError = e;
            // else: network error, fall through
        }

        // 2. Fallback: fetch the known active org by ID
        const knownId = getStoredOrganizationId();
        if (knownId) {
            try {
                const org = await pick<any>(OrganizationControllerService.getOrganization({ organizationId: knownId }));
                if (org?.id) return [org];
            } catch (e: any) {
                if (isForbidden(e)) forbiddenError = e;
            }
        }

        // If all attempts hit FORBIDDEN, propagate so callers can show re-login prompt
        if (forbiddenError) throw forbiddenError;

        return [];
    }

    static createOrganization(requestBody: any): Promise<any> {
        return pick(OrganizationControllerService.createOrganization({ requestBody }));
    }

    static updateOrganization(id: string, requestBody: any): Promise<any> {
        return pick(OrganizationControllerService.updateOrganization({ organizationId: id, requestBody }));
    }

    static getOrganizationById(id: string): Promise<any> {
        return pick(OrganizationControllerService.getOrganization({ organizationId: id }));
    }
}

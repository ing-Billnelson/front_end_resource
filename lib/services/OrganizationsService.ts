/**
 * Organizations facade — adapter over the new `organization-controller` (`/api/organizations`).
 * Keeps the legacy method names used by the company settings page.
 */
import { OrganizationControllerService } from "@/lib/generated";
import { unwrap } from "@/lib/api";

const pick = <T>(p: PromiseLike<any>): Promise<T> => Promise.resolve(p).then((r) => unwrap<T>(r));

export class OrganizationsService {
    static getMyOrganizations(): Promise<any[]> {
        return pick<any[]>(OrganizationControllerService.listMyOrganizations());
    }
    static createOrganization(requestBody: any): Promise<any> {
        return pick(OrganizationControllerService.createOrganization({ requestBody }));
    }
    static updateOrganization(id: string, requestBody: any): Promise<any> {
        return pick(OrganizationControllerService.updateOrganization({ organizationId: id, requestBody }));
    }
}

/**
 * Agencies facade — adapter over the new org-scoped `agency-controller`
 * (`/api/organizations/{organizationId}/agencies`).
 *
 * The new endpoints are organization-scoped, so the org id is resolved internally.
 * Mapping notes:
 *  - lifecycle: deactivate -> suspend, activate -> activate, delete -> close (governance).
 *  - `updateAgency` is generated without the `organizationId` path param, so the update goes
 *    through the low-level request with the correct URL.
 *  - the response uses `active`; we also expose `isActive` for legacy consumers.
 */
import { AgencyControllerService } from "@/lib/generated";
import { request as __request } from "@/lib/generated/core/request";
import { OpenAPI } from "@/lib/generated/core/OpenAPI";
import { unwrap } from "@/lib/api-envelope";
import { resolveOrganizationId } from "@/lib/auth/resolve-org";

async function orgId(): Promise<string> {
    const id = await resolveOrganizationId();
    if (!id) throw new Error("Aucune organisation active. Veuillez vous connecter ou sélectionner une organisation.");
    return id;
}

const norm = (a: any) => ({ ...a, isActive: a?.active ?? a?.isActive });

export class AgenciesService {
    static async getAll(type?: string): Promise<any[]> {
        const organizationId = await orgId();
        const list = await Promise.resolve(
            AgencyControllerService.listAgencies({ organizationId })
        ).then((r) => unwrap<any[]>(r));
        const mapped = (list ?? []).map(norm);
        return type ? mapped.filter((a: any) => (a.type ?? a.agencyType) === type) : mapped;
    }

    static async getActive(): Promise<any[]> {
        return (await AgenciesService.getAll()).filter((a: any) => a.isActive !== false);
    }

    static async create(requestBody: any): Promise<any> {
        const organizationId = await orgId();
        return Promise.resolve(
            AgencyControllerService.createAgency({ organizationId, requestBody })
        ).then((r) => unwrap(r));
    }

    static async update(id: string, requestBody: any): Promise<any> {
        const organizationId = await orgId();
        const res = await __request(OpenAPI, {
            method: "PATCH",
            url: "/api/organizations/{organizationId}/agencies/{agencyId}",
            path: { organizationId, agencyId: id },
            body: requestBody,
            mediaType: "application/json",
        });
        return unwrap(res);
    }

    static async deactivate1(id: string): Promise<any> {
        const organizationId = await orgId();
        return Promise.resolve(
            AgencyControllerService.suspendAgency({
                organizationId,
                agencyId: id,
                requestBody: { reason: "Désactivée depuis l'interface d'administration" },
            })
        ).then((r) => unwrap(r));
    }

    static async activate1(id: string): Promise<any> {
        const organizationId = await orgId();
        return Promise.resolve(
            AgencyControllerService.activateAgency({
                organizationId,
                agencyId: id,
                requestBody: { reason: "Activée depuis l'interface d'administration" },
            })
        ).then((r) => unwrap(r));
    }

    static async delete(id: string): Promise<void> {
        const organizationId = await orgId();
        await Promise.resolve(
            AgencyControllerService.closeAgency({
                organizationId,
                agencyId: id,
                requestBody: { reason: "Fermée depuis l'interface d'administration" },
            })
        );
    }
}

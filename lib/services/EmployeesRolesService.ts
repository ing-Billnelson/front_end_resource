/**
 * Employees / roles / permissions facade.
 */
import {
    EmployeeControllerService,
    RoleControllerService,
    ActorControllerService,
} from "@/lib/generated";
import { API_PREFIX } from "@/lib/api-config";
import { unwrap } from "@/lib/api-envelope";
import { formatPersonnelApiError, throwIfNotOk } from "@/lib/personnel/api-error";
import { normalizePermissionCatalog } from "@/lib/personnel/permissions";
import { resolveOrganizationId } from "@/lib/auth/resolve-org";
import { getStoredToken, getStoredTenantId, getStoredOrganizationId } from "@/lib/stores/auth.store";

const pick = <T>(p: PromiseLike<any>): Promise<T> =>
    Promise.resolve(p).then((r) => unwrap<T>(r)).catch((e) => { throw new Error(formatPersonnelApiError(e)); });

const voidify = (p: PromiseLike<any>): Promise<void> =>
    Promise.resolve(p).then(() => undefined).catch((e) => { throw new Error(formatPersonnelApiError(e)); });

const toCode = (name: string): string =>
    (name ?? "").trim().toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "") || "ROLE";

function normalizeMember(m: any, roleNameById: Map<string, string>) {
    return {
        ...m,
        userEmail: m.userEmail ?? m.email,
        userFirstName: m.userFirstName ?? m.firstName,
        userLastName: m.userLastName ?? m.lastName,
        active: m.status ? m.status === "ACTIVE" : m.active !== false,
        roleName: m.roleName ?? (m.roleId ? roleNameById.get(m.roleId) : undefined),
    };
}

export type InviteEmployeeRequest = {
    firstName?: string; lastName?: string; email: string; roleId?: string;
    agencyId?: string; jobTitle?: string; department?: string; phoneNumber?: string;
    employmentType?: string; matricule?: string; permissionIds?: string[];
};
export type CreateEmployeeRequest = InviteEmployeeRequest & { password?: string; username?: string };
export type UpdateEmployeeRequest = Partial<InviteEmployeeRequest>;
export type CreateRoleRequest = {
    name: string; code?: string; scopeType?: string; description?: string; permissions?: string[];
};
export type PermissionAssignRequest = { permissionIds: string[] };

function authHeaders(): Record<string, string> {
    const h: Record<string, string> = { "Content-Type": "application/json" };
    const token = getStoredToken();
    if (token) h["Authorization"] = `Bearer ${token}`;
    const tenantId = getStoredTenantId();
    if (tenantId) h["X-Tenant-Id"] = tenantId;
    const orgId = getStoredOrganizationId();
    if (orgId) h["X-Organization-Id"] = orgId;
    return h;
}

export class EmployeesRolesService {
    static async getEmployees(): Promise<any[]> {
        const organizationId = await resolveOrganizationId();
        if (!organizationId) throw new Error("Aucune organisation active.");
        const [members, roles] = await Promise.all([
            pick<any[]>(EmployeeControllerService.listEmployees1({ organizationId })),
            EmployeesRolesService.getRoles(),
        ]);
        const roleName = new Map((roles ?? []).filter((r: any) => r?.id).map((r: any) => [r.id, r.name]));
        return (members ?? []).map((m) => normalizeMember(m, roleName));
    }

    static async createEmployee(requestBody: CreateEmployeeRequest): Promise<any> {
        const organizationId = await resolveOrganizationId();
        if (!organizationId) throw new Error("Aucune organisation active.");
        if (!requestBody.roleId) throw new Error("Le rôle est obligatoire pour attribuer des droits.");

        const actorRes = await pick<any>(ActorControllerService.createActor({
            requestBody: {
                firstName: requestBody.firstName,
                lastName: requestBody.lastName,
                email: requestBody.email,
                phoneNumber: requestBody.phoneNumber,
                organizationId,
            } as any,
        }));
        const actorId = actorRes?.id ?? actorRes?.actorId;
        if (!actorId) throw new Error("Création de l'acteur employé échouée.");

        const username = requestBody.username ?? `${requestBody.email.split("@")[0]}_${Date.now().toString(36)}`;
        const registerRes = await fetch(`${API_PREFIX}/auth/register`, {
            method: "POST",
            headers: authHeaders(),
            body: JSON.stringify({
                actorId, username, email: requestBody.email,
                authProvider: "LOCAL", phoneNumber: requestBody.phoneNumber, password: requestBody.password,
            }),
        });
        await throwIfNotOk(registerRes, "Enregistrement utilisateur échoué.");

        return pick(EmployeeControllerService.inviteEmployee({
            organizationId,
            requestBody: {
                firstName: requestBody.firstName, lastName: requestBody.lastName,
                email: requestBody.email, roleId: requestBody.roleId,
                agencyId: requestBody.agencyId, permissions: requestBody.permissionIds,
            } as any,
        }));
    }

    static async inviteEmployee(requestBody: InviteEmployeeRequest): Promise<any> {
        const organizationId = await resolveOrganizationId();
        if (!organizationId) throw new Error("Aucune organisation active.");
        if (!requestBody.roleId) throw new Error("Le rôle est obligatoire pour attribuer des droits.");
        return pick(EmployeeControllerService.inviteEmployee({
            organizationId,
            requestBody: {
                firstName: requestBody.firstName, lastName: requestBody.lastName,
                email: requestBody.email, roleId: requestBody.roleId,
                agencyId: requestBody.agencyId, permissions: requestBody.permissionIds,
            } as any,
        }));
    }

    static removeEmployee(id: string): Promise<void> {
        return voidify(EmployeeControllerService.removeEmployee({ membershipId: id }));
    }

    static getRoles(): Promise<any[]> {
        return pick<any[]>(EmployeeControllerService.listRoles2());
    }

    static createRole(requestBody: CreateRoleRequest): Promise<any> {
        return pick(RoleControllerService.createRole({
            requestBody: {
                code: requestBody.code ?? toCode(requestBody.name),
                name: requestBody.name,
                scopeType: (requestBody.scopeType ?? "ORGANIZATION") as any,
                permissions: requestBody.permissions ?? [],
            } as any,
        }));
    }

    static deleteRole(roleId: string): Promise<void> {
        return voidify(RoleControllerService.deleteRole1({ id: roleId }));
    }

    static async getAllPermissions(): Promise<any[]> {
        const res = await fetch(`${API_PREFIX}/administration/permissions`, { headers: authHeaders() });
        await throwIfNotOk(res, "Impossible de charger le catalogue des permissions.");
        return normalizePermissionCatalog(unwrap<any[]>(await res.json()) ?? []);
    }

    static async replaceRolePermissions(roleId: string, requestBody: PermissionAssignRequest): Promise<any> {
        if (!requestBody.permissionIds?.length) {
            throw new Error("Sélectionnez au moins une permission.");
        }
        const res = await fetch(`${API_PREFIX}/administration/roles/${roleId}/permissions`, {
            method: "PUT",
            headers: authHeaders(),
            body: JSON.stringify({ permissions: requestBody.permissionIds }),
        });
        await throwIfNotOk(res, "Impossible de mettre à jour les permissions.");
        return unwrap(await res.json());
    }

    static updateEmployee(_id: string, _body: UpdateEmployeeRequest): Promise<any> {
        return Promise.reject(new Error(
            "La modification d'un membre n'est pas encore disponible. Retirez-le et réinvitez-le avec le bon rôle.",
        ));
    }

    static getCustomerPrefill(_id: string): Promise<any> {
        return Promise.reject(new Error("Pré-remplissage depuis un employé non disponible."));
    }
}

export { formatPersonnelApiError };

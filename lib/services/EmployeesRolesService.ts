/**
 * Employees / roles / permissions facade.
 *
 * Adapter over the backend:
 *  - org membership  -> EmployeeControllerService (/api/employees, /api/employees/invite)
 *  - roles listing   -> EmployeeControllerService.listRoles2 (/api/employees/roles)
 *  - role CRUD       -> RoleControllerService (/api/roles)
 *
 * Employee creation flow (3 steps before invite):
 *   1. POST /api/actors        — create identity actor
 *   2. POST /api/auth/register — register as user account in the tenant
 *   3. POST /api/employees/invite — attach to org with role + agency
 */
import {
    EmployeeControllerService,
    RoleControllerService,
    ActorControllerService,
} from "@/lib/generated";
import { unwrap, API_PREFIX, AUTH_CLIENT_ID, AUTH_CLIENT_KEY } from "@/lib/api";
import { resolveOrganizationId } from "@/lib/auth/resolve-org";
import { getStoredToken, getStoredTenantId, getStoredOrganizationId } from "@/lib/stores/auth.store";

const pick = <T>(p: PromiseLike<any>): Promise<T> => Promise.resolve(p).then((r) => unwrap<T>(r));
const voidify = (p: PromiseLike<any>): Promise<void> => Promise.resolve(p).then(() => undefined);

const toCode = (name: string): string =>
    (name ?? "").trim().toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "") || "ROLE";

export type InviteEmployeeRequest = {
    firstName?: string; lastName?: string; email: string; roleId?: string;
    agencyId?: string; jobTitle?: string; department?: string; phoneNumber?: string;
    employmentType?: string; matricule?: string; permissionIds?: string[];
};
export type CreateEmployeeRequest = InviteEmployeeRequest & {
    password?: string;
    username?: string;
};
export type UpdateEmployeeRequest = Partial<InviteEmployeeRequest>;
export type CreateRoleRequest = {
    name: string;
    code?: string;
    scopeType?: string;
    description?: string;
    permissions?: string[];
};
export type PermissionAssignRequest = { permissionIds: string[] };

/** Builds auth headers for direct fetch calls (tenant + org scoped). */
function authHeaders(): Record<string, string> {
    const h: Record<string, string> = {
        "Content-Type": "application/json",
        "X-Client-Id": AUTH_CLIENT_ID,
        "X-Api-Key": AUTH_CLIENT_KEY,
    };
    const token = getStoredToken();
    if (token) h["Authorization"] = `Bearer ${token}`;
    const tenantId = getStoredTenantId();
    if (tenantId) h["X-Tenant-Id"] = tenantId;
    const orgId = getStoredOrganizationId();
    if (orgId) h["X-Organization-Id"] = orgId;
    return h;
}

export class EmployeesRolesService {
    // ── Members ─────────────────────────────────────────────────────────────
    static async getEmployees(): Promise<any[]> {
        const organizationId = await resolveOrganizationId();
        if (!organizationId) return [];
        const [members, roles] = await Promise.all([
            pick<any[]>(EmployeeControllerService.listEmployees1({ organizationId })).catch(() => []),
            EmployeesRolesService.getRoles().catch(() => [] as any[]),
        ]);
        const roleName = new Map<string, string>(
            (roles ?? []).filter((r: any) => r?.id).map((r: any) => [r.id, r.name])
        );
        return (members ?? []).map((m: any) => ({
            ...m,
            active: m.status ? m.status === "ACTIVE" : m.active,
            roleName: m.roleId ? roleName.get(m.roleId) : undefined,
        }));
    }

    /**
     * Full 3-step employee creation:
     *   1. POST /api/actors         → create identity actor
     *   2. POST /api/auth/register  → create user account in tenant
     *   3. POST /api/employees/invite → attach to org with role + agency
     */
    static async createEmployee(requestBody: CreateEmployeeRequest): Promise<any> {
        const organizationId = await resolveOrganizationId();
        if (!organizationId) throw new Error("Aucune organisation active.");

        // Step 1 — Create actor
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

        // Step 2 — Register user account
        const username = requestBody.username
            ?? requestBody.email.split("@")[0] + "_" + Date.now().toString(36);
        const registerRes = await fetch(`${API_PREFIX}/auth/register`, {
            method: "POST",
            headers: authHeaders(),
            body: JSON.stringify({
                actorId,
                username,
                email: requestBody.email,
                authProvider: "LOCAL",
                phoneNumber: requestBody.phoneNumber,
                password: requestBody.password,
            }),
        });
        if (!registerRes.ok) {
            const e = await registerRes.json().catch(() => ({}));
            throw new Error(e?.message ?? `Enregistrement utilisateur échoué (${registerRes.status})`);
        }

        // Step 3 — Invite to org
        return pick(EmployeeControllerService.inviteEmployee({
            organizationId,
            requestBody: {
                email: requestBody.email,
                roleId: requestBody.roleId,
                agencyId: requestBody.agencyId,
                permissions: requestBody.permissionIds,
            } as any,
        }));
    }

    static async inviteEmployee(requestBody: InviteEmployeeRequest): Promise<any> {
        const organizationId = await resolveOrganizationId();
        if (!organizationId) throw new Error("Aucune organisation active.");
        return pick(EmployeeControllerService.inviteEmployee({
            organizationId,
            requestBody: {
                email: requestBody.email,
                roleId: requestBody.roleId,
                agencyId: requestBody.agencyId,
                permissions: requestBody.permissionIds,
            } as any,
        }));
    }

    static removeEmployee(id: string): Promise<void> {
        return voidify(EmployeeControllerService.removeEmployee({ membershipId: id }));
    }

    static updateEmployee(_id: string, _requestBody: UpdateEmployeeRequest): Promise<any> {
        return Promise.reject(new Error("Mise à jour employé non disponible sur ce backend."));
    }
    static activateEmployee(_id: string): Promise<any> {
        return Promise.reject(new Error("Activation employé non disponible sur ce backend."));
    }
    static deactivateEmployee(_id: string): Promise<any> {
        return Promise.reject(new Error("Désactivation employé non disponible sur ce backend."));
    }
    static resendInvitation(_id: string): Promise<void> {
        return Promise.reject(new Error("Renvoi d'invitation non disponible sur ce backend."));
    }
    static getCustomerPrefill(_id: string): Promise<any> {
        return Promise.reject(new Error("Pré-remplissage depuis un employé non disponible sur ce backend."));
    }

    // ── Roles ───────────────────────────────────────────────────────────────

    /** Lists roles for employee selects — uses /api/employees/roles (org-scoped). */
    static getRoles(): Promise<any[]> {
        return pick<any[]>(EmployeeControllerService.listRoles2());
    }

    /** Creates a role via POST /api/roles. */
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

    // ── Permissions ─────────────────────────────────────────────────────────
    static async getAllPermissions(): Promise<any[]> {
        // Permissions are listed via administration controller — kept as-is
        try {
            const res = await fetch(`${API_PREFIX}/administration/permissions`, {
                headers: authHeaders(),
            });
            if (!res.ok) return [];
            const body = await res.json();
            const perms: any[] = unwrap<any[]>(body) ?? [];
            return perms.map((p: any) => ({ ...p, id: p.id ?? p.code }));
        } catch {
            return [];
        }
    }

    static async replaceRolePermissions(roleId: string, requestBody: PermissionAssignRequest): Promise<any> {
        const res = await fetch(`${API_PREFIX}/roles/${roleId}/permissions`, {
            method: "PUT",
            headers: authHeaders(),
            body: JSON.stringify({ permissions: requestBody.permissionIds }),
        });
        return unwrap(await res.json());
    }
}

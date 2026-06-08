/**
 * Employees / roles / permissions facade.
 *
 * Adapter over the new backend:
 *  - org membership  -> `employee-controller` (`/api/employees`, `/api/employees/invite`)
 *  - roles & perms   -> `administration-controller` (`/api/administration/roles|permissions`)
 *
 * The membership model changed (invite-based): there is no direct create-with-password,
 * partial update, activate/deactivate, resend-invitation or customer-prefill on this API.
 * Those operations degrade gracefully with a clear message until an equivalent is wired
 * & validated against a running backend.
 */
import { EmployeeControllerService, AdministrationControllerService } from "@/lib/generated";
import { unwrap } from "@/lib/api";
import { resolveOrganizationId } from "@/lib/auth/resolve-org";

const pick = <T>(p: PromiseLike<any>): Promise<T> => Promise.resolve(p).then((r) => unwrap<T>(r));
const voidify = (p: PromiseLike<any>): Promise<void> => Promise.resolve(p).then(() => undefined);

const UNSUPPORTED =
    "Cette opération sur les employés n'est pas disponible sur ce backend (modèle d'adhésion par invitation).";

const toCode = (name: string): string =>
    (name ?? "").trim().toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "") || "ROLE";

export type InviteEmployeeRequest = {
    firstName?: string; lastName?: string; email: string; roleId?: string;
    agencyId?: string; jobTitle?: string; department?: string; phoneNumber?: string;
    employmentType?: string; matricule?: string; permissionIds?: string[];
};
export type CreateEmployeeRequest = InviteEmployeeRequest & { password?: string };
export type UpdateEmployeeRequest = Partial<InviteEmployeeRequest>;
export type CreateRoleRequest = { name: string; description?: string };
export type PermissionAssignRequest = { permissionIds: string[] };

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

    /** No create-with-password on the new API — fall back to an invitation. */
    static createEmployee(requestBody: CreateEmployeeRequest): Promise<any> {
        return EmployeesRolesService.inviteEmployee(requestBody);
    }

    static removeEmployee(id: string): Promise<void> {
        return voidify(EmployeeControllerService.removeEmployee({ membershipId: id }));
    }

    static updateEmployee(_id: string, _requestBody: UpdateEmployeeRequest): Promise<any> {
        return Promise.reject(new Error(UNSUPPORTED));
    }
    static activateEmployee(_id: string): Promise<any> {
        return Promise.reject(new Error(UNSUPPORTED));
    }
    static deactivateEmployee(_id: string): Promise<any> {
        return Promise.reject(new Error(UNSUPPORTED));
    }
    static resendInvitation(_id: string): Promise<void> {
        return Promise.reject(new Error(UNSUPPORTED));
    }
    static getCustomerPrefill(_id: string): Promise<any> {
        return Promise.reject(new Error("Pré-remplissage depuis un employé non disponible sur ce backend."));
    }

    // ── Roles ───────────────────────────────────────────────────────────────
    static getRoles(): Promise<any[]> {
        return pick<any[]>(AdministrationControllerService.listRoles1());
    }

    static createRole(requestBody: CreateRoleRequest): Promise<any> {
        return pick(AdministrationControllerService.createRole1({
            requestBody: { code: toCode(requestBody.name), name: requestBody.name, permissions: [] } as any,
        }));
    }

    static deleteRole(roleId: string): Promise<void> {
        return voidify(AdministrationControllerService.deleteRole({ roleId }));
    }

    // ── Permissions ─────────────────────────────────────────────────────────
    static async getAllPermissions(): Promise<any[]> {
        const perms = await pick<any[]>(AdministrationControllerService.listPermissions());
        // Admin permissions are identified by `code`; expose it as `id` so the editor works
        // and the selected ids map back to the codes stored on roles.
        return (perms ?? []).map((p: any) => ({ ...p, id: p.id ?? p.code }));
    }

    static replaceRolePermissions(roleId: string, requestBody: PermissionAssignRequest): Promise<any> {
        return pick(AdministrationControllerService.replaceRolePermissions({
            roleId,
            requestBody: { permissions: requestBody.permissionIds } as any,
        }));
    }
}

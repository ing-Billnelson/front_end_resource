import type { OrganizationMember } from '../models/OrganizationMember';
import type { Role } from '../models/Role';
import type { Permission } from '../models/Permission';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export type InviteEmployeeRequest = {
    firstName: string;
    lastName: string;
    email: string;
    roleId: string;
    agencyId?: string;
    jobTitle?: string;
    department?: string;
    phoneNumber?: string;
    employmentType?: 'FULL_TIME' | 'PART_TIME' | 'CONTRACTOR' | 'INTERN';
    matricule?: string;
};

export type CreateEmployeeRequest = {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    roleId?: string;
    agencyId?: string;
    permissionIds?: string[];
    jobTitle?: string;
    department?: string;
    phoneNumber?: string;
    employmentType?: 'FULL_TIME' | 'PART_TIME' | 'CONTRACTOR' | 'INTERN';
    matricule?: string;
};

export type UpdateEmployeeRequest = {
    roleId?: string;
    agencyId?: string;
    jobTitle?: string;
    department?: string;
    phoneNumber?: string;
    employmentType?: 'FULL_TIME' | 'PART_TIME' | 'CONTRACTOR' | 'INTERN';
    matricule?: string;
};

export type CreateRoleRequest = {
    name: string;
    description?: string;
};

export type PermissionAssignRequest = {
    permissionIds: string[];
};

export class EmployeesRolesService {

    // ── Membres ────────────────────────────────────────────────────────────────

    /** GET /api/v1/employees */
    public static getEmployees(): CancelablePromise<Array<OrganizationMember>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees',
        });
    }

    /** GET /api/v1/employees/active */
    public static getActiveEmployees(): CancelablePromise<Array<OrganizationMember>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/active',
        });
    }

    /** GET /api/v1/employees/by-agency/{agencyId} */
    public static getByAgency(agencyId: string): CancelablePromise<Array<OrganizationMember>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/by-agency/{agencyId}',
            path: { agencyId },
        });
    }

    /** GET /api/v1/employees/{id} */
    public static getEmployeeById(id: string): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/{id}',
            path: { id },
            errors: { 404: 'Membre introuvable' },
        });
    }

    /** POST /api/v1/employees/invite — mot de passe auto-généré, email envoyé (201) */
    public static inviteEmployee(
        requestBody: InviteEmployeeRequest,
    ): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/employees/invite',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /** POST /api/v1/employees — création directe avec mot de passe (201) */
    public static createEmployee(
        requestBody: CreateEmployeeRequest,
    ): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/employees',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /** PUT /api/v1/employees/{id} — mise à jour partielle */
    public static updateEmployee(
        id: string,
        requestBody: UpdateEmployeeRequest,
    ): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/employees/{id}',
            path: { id },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /** PATCH /api/v1/employees/{id}/activate */
    public static activateEmployee(id: string): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/employees/{id}/activate',
            path: { id },
        });
    }

    /** PATCH /api/v1/employees/{id}/deactivate — désactive sans supprimer le compte */
    public static deactivateEmployee(id: string): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/employees/{id}/deactivate',
            path: { id },
        });
    }

    /** DELETE /api/v1/employees/{id} — supprime membre ET compte utilisateur (204) */
    public static removeEmployee(id: string): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/employees/{id}',
            path: { id },
        });
    }

    /** POST /api/v1/employees/{id}/resend-invitation — regénère mdp + renvoi email (204) */
    public static resendInvitation(id: string): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/employees/{id}/resend-invitation',
            path: { id },
        });
    }

    /** GET /api/v1/employees/me — profil professionnel de l'employé connecté */
    public static getMe(): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/me',
            errors: { 404: 'Profil employé introuvable pour cet utilisateur' },
        });
    }

    /** PATCH /api/v1/employees/me — l'employé peut modifier son téléphone uniquement */
    public static updateMe(phoneNumber: string): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/employees/me',
            body: { phoneNumber },
            mediaType: 'application/json',
        });
    }

    /** GET /api/v1/employees/by-matricule/{matricule} */
    public static getByMatricule(matricule: string): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/by-matricule/{matricule}',
            path: { matricule },
            errors: { 404: 'Aucun employé trouvé pour ce matricule' },
        });
    }

    /** GET /api/v1/employees/by-matricule/{matricule}/customer-prefill */
    public static getPrefillByMatricule(matricule: string): CancelablePromise<{
        name: string; shortName?: string; email?: string; phoneNumber?: string;
        jobTitle?: string; isInternal: boolean;
        linkedMemberId: string; linkedOrganizationId: string; matricule?: string;
    }> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/by-matricule/{matricule}/customer-prefill',
            path: { matricule },
            errors: { 404: 'Aucun employé trouvé pour ce matricule' },
        });
    }

    /** GET /api/v1/employees/{id}/customer-prefill — prefill customer form from employee */
    public static getCustomerPrefill(id: string): CancelablePromise<{
        name: string;
        shortName?: string;
        email?: string;
        phoneNumber?: string;
        jobTitle?: string;
        isInternal: boolean;
        linkedMemberId: string;
        linkedOrganizationId: string;
        matricule?: string;
    }> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/{id}/customer-prefill',
            path: { id },
            errors: { 404: 'Employé introuvable' },
        });
    }

    // ── Rôles ─────────────────────────────────────────────────────────────────

    /** GET /api/v1/employees/roles */
    public static getRoles(): CancelablePromise<Array<Role>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/roles',
        });
    }

    /** GET /api/v1/employees/roles/{roleId} */
    public static getRoleById(roleId: string): CancelablePromise<Role> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/roles/{roleId}',
            path: { roleId },
            errors: { 404: 'Rôle introuvable' },
        });
    }

    /** POST /api/v1/employees/roles — Owner uniquement (201) */
    public static createRole(requestBody: CreateRoleRequest): CancelablePromise<Role> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/employees/roles',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /** DELETE /api/v1/employees/roles/{roleId} — Owner uniquement (204) */
    public static deleteRole(roleId: string): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/employees/roles/{roleId}',
            path: { roleId },
        });
    }

    // ── Permissions ────────────────────────────────────────────────────────────

    /** GET /api/v1/employees/permissions — catalogue complet */
    public static getAllPermissions(): CancelablePromise<Array<Permission>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/permissions',
        });
    }

    /** GET /api/v1/employees/roles/{roleId}/permissions */
    public static getPermissionsByRole(roleId: string): CancelablePromise<Array<Permission>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/roles/{roleId}/permissions',
            path: { roleId },
        });
    }

    /** PUT /api/v1/employees/roles/{roleId}/permissions — remplacement complet (Owner) */
    public static replaceRolePermissions(
        roleId: string,
        requestBody: PermissionAssignRequest,
    ): CancelablePromise<Role> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/employees/roles/{roleId}/permissions',
            path: { roleId },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /** POST /api/v1/employees/roles/{roleId}/permissions — ajout sans retrait (Owner, 204) */
    public static addRolePermissions(
        roleId: string,
        requestBody: PermissionAssignRequest,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/employees/roles/{roleId}/permissions',
            path: { roleId },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

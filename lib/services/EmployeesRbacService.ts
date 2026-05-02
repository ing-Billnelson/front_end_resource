/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateEmployeeRequest } from '../models/CreateEmployeeRequest';
import type { CreateRoleRequest } from '../models/CreateRoleRequest';
import type { InviteEmployeeRequest } from '../models/InviteEmployeeRequest';
import type { OrganizationMember } from '../models/OrganizationMember';
import type { PageResponse } from '../models/PageResponse';
import type { Permission } from '../models/Permission';
import type { PermissionAssignRequest } from '../models/PermissionAssignRequest';
import type { Role } from '../models/Role';
import type { UpdateEmployeeRequest } from '../models/UpdateEmployeeRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class EmployeesRbacService {
    /**
     * Détail d'un employé
     * Retourne le profil complet d'un membre : informations personnelles, poste,
     * agence de rattachement, rôle et liste des permissions accordées.
     *
     * Retourne `404` si le membre est hors du scope de l'appelant.
     *
     * @param id UUID du membre (organization_members.id)
     * @returns OrganizationMember Profil du membre
     * @throws ApiError
     */
    public static getById(
        id: string,
    ): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Membre introuvable ou hors scope`,
            },
        });
    }
    /**
     * Mettre à jour un employé
     * Mise à jour partielle : seuls les champs non-null de la requête sont appliqués.
     *
     * Champs modifiables : `roleId`, `agencyId`, `jobTitle`, `department`, `phoneNumber`, `employmentType`.
     *
     * @param id
     * @param requestBody
     * @returns OrganizationMember Membre mis à jour
     * @throws ApiError
     */
    public static updateEmployee(
        id: string,
        requestBody: UpdateEmployeeRequest,
    ): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/employees/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                404: `Membre introuvable`,
            },
        });
    }
    /**
     * Supprimer un employé
     * **Action irréversible.** Supprime le lien de membership ET le compte utilisateur associé.
     *
     * À utiliser avec précaution. Préférez `PATCH /{id}/deactivate` pour une désactivation réversible.
     *
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static removeEmployee(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/employees/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Membre introuvable`,
            },
        });
    }
    /**
     * Détail d'un rôle avec ses permissions
     * @param roleId UUID du rôle
     * @returns Role Rôle trouvé
     * @throws ApiError
     */
    public static getRoleById(
        roleId: string,
    ): CancelablePromise<Role> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/roles/{roleId}',
            path: {
                'roleId': roleId,
            },
            errors: {
                404: `Rôle introuvable`,
            },
        });
    }
    /**
     * Supprimer un rôle
     * Supprime le rôle et toutes ses associations de permissions.
     * **Attention :** les membres qui ont ce rôle devront être réassignés manuellement.
     * **Réservé au Owner.**
     *
     * @param roleId
     * @returns void
     * @throws ApiError
     */
    public static deleteRole(
        roleId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/employees/roles/{roleId}',
            path: {
                'roleId': roleId,
            },
        });
    }
    /**
     * Permissions d'un rôle
     * Retourne la liste des permissions actuellement assignées au rôle.
     * @param roleId
     * @returns Permission Permissions du rôle
     * @throws ApiError
     */
    public static getPermissionsByRole(
        roleId: string,
    ): CancelablePromise<Array<Permission>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/roles/{roleId}/permissions',
            path: {
                'roleId': roleId,
            },
        });
    }
    /**
     * Remplacer les permissions d'un rôle
     * **Remplacement complet** : retire toutes les permissions existantes et assigne
     * exactement les IDs fournis. Pour un ajout sans suppression, utilisez
     * `POST /roles/{roleId}/permissions`.
     *
     * **Réservé au Owner.**
     *
     * @param roleId
     * @param requestBody
     * @returns Role Rôle mis à jour avec les nouvelles permissions
     * @throws ApiError
     */
    public static updateRolePermissions(
        roleId: string,
        requestBody: PermissionAssignRequest,
    ): CancelablePromise<Role> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/employees/roles/{roleId}/permissions',
            path: {
                'roleId': roleId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                403: `Réservé au Owner`,
            },
        });
    }
    /**
     * Ajouter des permissions à un rôle
     * Ajoute les permissions listées **sans supprimer** celles existantes (merge).
     * Les doublons sont ignorés (`ON CONFLICT DO NOTHING`).
     *
     * **Réservé au Owner.**
     *
     * @param roleId
     * @param requestBody
     * @returns void
     * @throws ApiError
     */
    public static addPermissionsToRole(
        roleId: string,
        requestBody: PermissionAssignRequest,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/employees/roles/{roleId}/permissions',
            path: {
                'roleId': roleId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Lister les employés
     * Retourne la liste des membres de l'organisation courante.
     *
     * **Visibilité automatique par scope :**
     * - Owner / Admin global → tous les employés de l'organisation.
     * - Manager d'agence → uniquement les membres de son agence.
     *
     * @param search Recherche sur prénom, nom ou email
     * @param agencyId Filtre par agence
     * @param active Filtre actifs/inactifs
     * @param roleId Filtre par rôle
     * @param employmentType FULL_TIME | PART_TIME | CONTRACTOR | INTERN
     * @param page Page 0-based
     * @param size Taille de page
     * @returns PageResponse Page d'employés
     * @throws ApiError
     */
    public static getEmployees(
        search?: string,
        agencyId?: string,
        active?: boolean,
        roleId?: string,
        employmentType?: string,
        page?: number,
        size: number = 50,
    ): CancelablePromise<PageResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees',
            query: {
                'search': search,
                'agencyId': agencyId,
                'active': active,
                'roleId': roleId,
                'employmentType': employmentType,
                'page': page,
                'size': size,
            },
            errors: {
                401: `Non authentifié`,
            },
        });
    }
    /**
     * Créer un employé avec mot de passe explicite
     * Alternative à `/invite` : le RH fournit le mot de passe directement.
     * Utile pour les imports en masse ou les scripts d'onboarding.
     *
     * Possibilité de créer un rôle personnalisé à la volée via `permissionIds`.
     *
     * @param requestBody
     * @returns OrganizationMember Employé créé
     * @throws ApiError
     */
    public static createEmployee(
        requestBody: CreateEmployeeRequest,
    ): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/employees',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Données invalides`,
            },
        });
    }
    /**
     * Renvoyer l'invitation
     * Génère un nouveau mot de passe temporaire, le sauvegarde en base et renvoie
     * l'email d'invitation. Utile si l'employé n'a pas reçu le premier email.
     *
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static resendInvitation(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/employees/{id}/resend-invitation',
            path: {
                'id': id,
            },
            errors: {
                404: `Membre introuvable`,
            },
        });
    }
    /**
     * Lister tous les rôles
     * Retourne tous les rôles système et les rôles personnalisés créés par l'organisation,
     * avec leurs permissions associées.
     *
     * **Rôles système pré-définis :**
     * `ROLE_ADMIN`, `ROLE_MANAGER`, `ROLE_COMMERCIAL`, `ROLE_TIER_CUSTOMER`,
     * `ROLE_TIER_SUPPLIER`, `ROLE_TIER_PROSPECT`, `ROLE_TIER_AGENT`
     *
     * @returns Role Liste des rôles avec permissions
     * @throws ApiError
     */
    public static getRoles(): CancelablePromise<Array<Role>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/roles',
        });
    }
    /**
     * Créer un rôle global
     * Crée un rôle réutilisable au niveau de l'organisation.
     * **Réservé au Owner.** Les permissions sont assignées séparément via
     * `PUT /roles/{roleId}/permissions`.
     *
     * @param requestBody
     * @returns Role Rôle créé
     * @throws ApiError
     */
    public static createRole(
        requestBody: CreateRoleRequest,
    ): CancelablePromise<Role> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/employees/roles',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Inviter un employé par email
     * **Flux recommandé.** Crée le compte utilisateur, génère automatiquement un mot de passe
     * sécurisé et envoie un email d'invitation HTML à l'adresse fournie.
     *
     * L'employé devra changer son mot de passe à la première connexion.
     *
     * **Permissions requises :** droits RH sur l'agence cible (ou Admin global/Owner).
     *
     * @param requestBody Données de l'invitation
     * @returns OrganizationMember Employé invité, email envoyé
     * @throws ApiError
     */
    public static inviteEmployee(
        requestBody: InviteEmployeeRequest,
    ): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/employees/invite',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Email déjà utilisé dans l'organisation`,
                403: `Droits RH insuffisants`,
            },
        });
    }
    /**
     * Désactiver un employé
     * Passe `isActive` à `false`. Le compte utilisateur est conservé.
     * Utilisez `DELETE` pour supprimer définitivement.
     *
     * @param id
     * @returns OrganizationMember Employé désactivé
     * @throws ApiError
     */
    public static deactivate(
        id: string,
    ): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/employees/{id}/deactivate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Activer un employé
     * Passe `isActive` à `true` sans toucher aux autres champs. Nécessite droits RH.
     * @param id
     * @returns OrganizationMember Employé activé
     * @throws ApiError
     */
    public static activate(
        id: string,
    ): CancelablePromise<OrganizationMember> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/employees/{id}/activate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Lister toutes les permissions disponibles
     * Retourne le catalogue complet des permissions du système.
     * Format : `{ resource: "CUSTOMER", action: "CREATE" }`.
     *
     * **Ressources disponibles :** CUSTOMER, SUPPLIER, PROSPECT, SALES_AGENT,
     * FINANCE, REPORT, AGENCY, INVENTORY.
     *
     * @returns Permission Catalogue de permissions
     * @throws ApiError
     */
    public static getAllPermissions(): CancelablePromise<Array<Permission>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/permissions',
        });
    }
    /**
     * Employés d'une agence spécifique
     * Retourne tous les membres rattachés à l'agence indiquée. Nécessite d'avoir les droits RH sur cette agence.
     * @param agencyId UUID de l'agence
     * @returns OrganizationMember Membres de l'agence
     * @throws ApiError
     */
    public static getByAgency(
        agencyId: string,
    ): CancelablePromise<Array<OrganizationMember>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/by-agency/{agencyId}',
            path: {
                'agencyId': agencyId,
            },
            errors: {
                403: `Accès refusé pour cette agence`,
            },
        });
    }
    /**
     * Lister les employés actifs uniquement
     * Même scope de visibilité que `GET /employees`, mais filtre sur `isActive = true`.
     * @returns OrganizationMember Employés actifs
     * @throws ApiError
     */
    public static getActiveEmployees(): CancelablePromise<Array<OrganizationMember>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/employees/active',
        });
    }
}

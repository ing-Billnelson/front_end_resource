import type { CreateOrganizationRequest } from '../models/CreateOrganizationRequest';
import type { Organization } from '../models/Organization';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class OrganizationsService {

    /** GET /organizations/my — organisations dont l'utilisateur est propriétaire */
    public static getMyOrganizations(): CancelablePromise<Array<Organization>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/organizations/my',
        });
    }

    /** GET /organizations/{id} */
    public static getOrganizationById(id: string): CancelablePromise<Organization> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/organizations/{id}',
            path: { id },
            errors: { 404: 'Organisation non trouvée' },
        });
    }

    /** POST /organizations — crée une organisation (201) */
    public static createOrganization(
        requestBody: CreateOrganizationRequest,
    ): CancelablePromise<Organization> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/organizations',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: 'Prérequis non rempli (ex: pas de Business Actor)',
                403: "Plan de l'utilisateur insuffisant",
            },
        });
    }

    /** PATCH /organizations/{id} — mise à jour partielle, Owner uniquement */
    public static updateOrganization(
        id: string,
        requestBody: Partial<CreateOrganizationRequest>,
    ): CancelablePromise<Organization> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/organizations/{id}',
            path: { id },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /** POST /organizations/{id}/transfer/{newOwnerId} — transfert de propriété */
    public static transferOwnership(
        id: string,
        newOwnerId: string,
    ): CancelablePromise<Organization> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/organizations/{id}/transfer/{newOwnerId}',
            path: { id, newOwnerId },
        });
    }
}

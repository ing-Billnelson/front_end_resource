import type { BusinessActor } from '../models/BusinessActor';
import type { BusinessActorRequest } from '../models/BusinessActorRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class BusinessActorsService {

    /** GET /api/v1/actors/me — profil Business Actor de l'utilisateur connecté */
    public static getMyProfile(): CancelablePromise<BusinessActor> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/actors/me',
            errors: { 404: 'Aucun profil Business Actor trouvé' },
        });
    }

    /** GET /api/v1/actors/{id} — Business Actor par UUID */
    public static getById(id: string): CancelablePromise<BusinessActor> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/actors/{id}',
            path: { id },
            errors: { 404: 'Business Actor introuvable' },
        });
    }

    /** POST /api/v1/actors/onboarding — crée le profil Business Actor (étape onboarding) */
    public static onboardUser(
        requestBody: BusinessActorRequest,
    ): CancelablePromise<BusinessActor> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/actors/onboarding',
            body: requestBody,
            mediaType: 'application/json',
            errors: { 409: 'Utilisateur déjà lié à un Business Actor' },
        });
    }

    /** PUT /api/v1/actors/me — mise à jour partielle du profil (null = champ non modifié) */
    public static updateProfile(
        requestBody: Partial<BusinessActorRequest>,
    ): CancelablePromise<BusinessActor> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/actors/me',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

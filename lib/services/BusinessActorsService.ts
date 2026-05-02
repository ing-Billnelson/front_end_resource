/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BusinessActor } from '../models/BusinessActor';
import type { BusinessActorRequest } from '../models/BusinessActorRequest';
import type { UpdateActorRequest } from '../models/UpdateActorRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BusinessActorsService {
    /**
     * Mon profil Business Actor
     * Retourne le profil légal de l'utilisateur connecté. `404` si l'onboarding n'a pas encore été effectué.
     * @returns BusinessActor Profil Business Actor
     * @throws ApiError
     */
    public static getMyProfile1(): CancelablePromise<BusinessActor> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/actors/me',
            errors: {
                404: `Aucun profil trouvé — onboarding requis`,
            },
        });
    }
    /**
     * Mettre à jour mon profil
     * Mise à jour partielle — seuls les champs non-null sont appliqués.
     *
     * **Champs modifiables :** name, niu, tradeRegistryNumber, website,
     * contactPhone, privateAddress, businessAddress, businessProfile.
     *
     * `404` si l'utilisateur n'a pas encore de profil Business Actor.
     *
     * @param requestBody Champs à modifier (null = non modifié)
     * @returns BusinessActor Profil mis à jour
     * @throws ApiError
     */
    public static updateMyProfile(
        requestBody: UpdateActorRequest,
    ): CancelablePromise<BusinessActor> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/actors/me',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                404: `Profil introuvable`,
            },
        });
    }
    /**
     * Créer son profil Business Actor
     * **Étape obligatoire d'onboarding.** L'utilisateur enregistre ses informations légales
     * (NIU, registre du commerce, adresse professionnelle).
     *
     * Ce profil est ensuite utilisé lors de la création d'une organisation.
     *
     * **Erreur 409 :** si l'utilisateur a déjà un profil Business Actor.
     *
     * @param requestBody Informations légales du propriétaire
     * @returns BusinessActor Profil créé
     * @throws ApiError
     */
    public static onboard(
        requestBody: BusinessActorRequest,
    ): CancelablePromise<BusinessActor> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/actors/onboarding',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                409: `Profil Business Actor déjà existant`,
            },
        });
    }
    /**
     * Profil d'un Business Actor par ID
     * Accès direct au profil d'un Business Actor par son UUID. Usage admin / inter-services.
     * @param id UUID du Business Actor
     * @returns BusinessActor Profil trouvé
     * @throws ApiError
     */
    public static getById2(
        id: string,
    ): CancelablePromise<BusinessActor> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/actors/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Introuvable`,
            },
        });
    }
}

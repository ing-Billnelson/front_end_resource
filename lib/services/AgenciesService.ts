/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Agency } from '../models/Agency';
import type { AgencySchedule } from '../models/AgencySchedule';
import type { CreateAgencyRequest } from '../models/CreateAgencyRequest';
import type { OpeningHoursRule } from '../models/OpeningHoursRule';
import type { OpenStatus } from '../models/OpenStatus';
import type { SpecialOpeningHours } from '../models/SpecialOpeningHours';
import type { UpdateAgencyRequest } from '../models/UpdateAgencyRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AgenciesService {
    /**
     * Détail d'une agence
     * Retourne le profil complet d'une agence : localisation, contacts, horaires, coordonnées GPS.
     * @param id
     * @returns Agency Profil de l'agence
     * @throws ApiError
     */
    public static getById1(
        id: string,
    ): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agencies/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Agence introuvable`,
            },
        });
    }
    /**
     * Mettre à jour une agence
     * Mise à jour partielle — seuls les champs non-null sont appliqués. `isHeadquarter` ne peut passer à `true` que si aucun HQ n'existe.
     * @param id
     * @param requestBody
     * @returns Agency Agence mise à jour
     * @throws ApiError
     */
    public static update(
        id: string,
        requestBody: UpdateAgencyRequest,
    ): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/agencies/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                404: `Agence introuvable`,
                409: `Conflit sur le siège social`,
            },
        });
    }
    /**
     * Supprimer une agence
     * **Action irréversible.** Supprime l'agence et toutes ses données associées (cascade DB).
     *
     * **Impossible si :**
     * - L'agence est le siège social (`isHeadquarter = true`).
     * - L'agence possède encore du stock (contrôle délégué au module Stock).
     *
     * Préférez `PATCH /{id}/deactivate` pour une désactivation réversible.
     *
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static delete(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/agencies/{id}',
            path: {
                'id': id,
            },
            errors: {
                409: `Suppression impossible (HQ ou stock présent)`,
            },
        });
    }
    /**
     * Mettre à jour les horaires réguliers
     * Remplace la totalité des horaires hebdomadaires pour une agence.
     * @param agencyId
     * @param requestBody
     * @returns OpeningHoursRule OK
     * @throws ApiError
     */
    public static updateRegularSchedule(
        agencyId: string,
        requestBody: Array<OpeningHoursRule>,
    ): CancelablePromise<Array<OpeningHoursRule>> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/agencies/{agencyId}/schedule/regular',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Lister tous les entrepôts
     * Récupère la liste de toutes les agences de type 'WAREHOUSE'.
     * @returns Agency OK
     * @throws ApiError
     */
    public static getAllWarehouses(): CancelablePromise<Array<Agency>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/warehouses',
        });
    }
    /**
     * Créer un nouvel entrepôt
     * Raccourci pour créer une agence avec le type 'WAREHOUSE' prédéfini.
     * @param requestBody
     * @returns Agency OK
     * @throws ApiError
     */
    public static createWarehouse(
        requestBody: CreateAgencyRequest,
    ): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/warehouses',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Lister toutes les agences
     * Retourne toutes les agences de l'organisation courante (tous types confondus).
     * Pour filtrer par type, utilisez `GET /api/v1/agencies?type=WAREHOUSE`.
     *
     * @param type Filtre optionnel par type : WAREHOUSE | POS | OFFICE | HQ
     * @returns Agency Liste des agences
     * @throws ApiError
     */
    public static getAll(
        type?: string,
    ): CancelablePromise<Array<Agency>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agencies',
            query: {
                'type': type,
            },
        });
    }
    /**
     * Créer une agence
     * Crée une nouvelle agence dans l'organisation courante.
     *
     * **Règles métier :**
     * - Plan FREE_TIER → impossible.
     * - Plan FREELANCE → limité à 1 agence.
     * - `isHeadquarter = true` → erreur si un HQ existe déjà.
     *
     * **Permissions requises :** Owner ou AGENCY:MANAGE_LOCAL.
     *
     * @param requestBody Données de la nouvelle agence
     * @returns Agency Agence créée
     * @throws ApiError
     */
    public static create(
        requestBody: CreateAgencyRequest,
    ): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/agencies',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                403: `Plan insuffisant ou droits manquants`,
                409: `Un siège social existe déjà`,
            },
        });
    }
    /**
     * Ajouter une fermeture/ouverture exceptionnelle
     * @param agencyId
     * @param requestBody
     * @returns SpecialOpeningHours Exception ajoutée
     * @throws ApiError
     */
    public static addException(
        agencyId: string,
        requestBody: SpecialOpeningHours,
    ): CancelablePromise<SpecialOpeningHours> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/agencies/{agencyId}/schedule/exceptions',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Date dans le passé`,
            },
        });
    }
    /**
     * Désactiver une agence
     * Passe `isActive` à `false`. L'agence est masquée mais conservée en base.
     * Les données de stock et les membres associés sont conservés.
     *
     * @param id
     * @returns Agency Agence désactivée
     * @throws ApiError
     */
    public static deactivate1(
        id: string,
    ): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/agencies/{id}/deactivate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Activer une agence
     * Passe `isActive` à `true`. L'agence devient visible et sélectionnable.
     * @param id
     * @returns Agency Agence activée
     * @throws ApiError
     */
    public static activate1(
        id: string,
    ): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/v1/agencies/{id}/activate',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Entrepôts
     * Alias sémantique de `GET /agencies?type=WAREHOUSE`. Retourne uniquement les entrepôts.
     * @returns Agency Entrepôts
     * @throws ApiError
     */
    public static getWarehouses(): CancelablePromise<Array<Agency>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agencies/warehouses',
        });
    }
    /**
     * Siège social
     * Retourne l'agence marquée comme siège social (`isHeadquarter = true`). `404` si aucun HQ n'est défini.
     * @returns Agency Siège social
     * @throws ApiError
     */
    public static getHeadquarter(): CancelablePromise<Agency> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agencies/headquarter',
            errors: {
                404: `Aucun siège social défini`,
            },
        });
    }
    /**
     * Agences par ville
     * Filtre les agences par ville. Utile pour les interfaces de sélection géographique.
     * @param city Nom de la ville
     * @returns Agency Agences de la ville
     * @throws ApiError
     */
    public static getByCity(
        city: string,
    ): CancelablePromise<Array<Agency>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agencies/by-city',
            query: {
                'city': city,
            },
        });
    }
    /**
     * Agences actives
     * Retourne uniquement les agences dont `isActive = true`.
     * @returns Agency Agences actives
     * @throws ApiError
     */
    public static getActive(): CancelablePromise<Array<Agency>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agencies/active',
        });
    }
    /**
     * Obtenir le planning complet d'une agence
     * Retourne les horaires réguliers et les exceptions à venir.
     * @param agencyId
     * @returns AgencySchedule OK
     * @throws ApiError
     */
    public static getSchedule(
        agencyId: string,
    ): CancelablePromise<AgencySchedule> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/agencies/{agencyId}/schedule',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * Vérifier si une agence est ouverte maintenant
     * Retourne le statut actuel (OUVERT/FERMÉ) en tenant compte du fuseau horaire de l'agence.
     * @param agencyId
     * @returns OpenStatus OK
     * @throws ApiError
     */
    public static getStatus(
        agencyId: string,
    ): CancelablePromise<OpenStatus> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/agencies/{agencyId}/schedule/status',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * Supprimer une exception d'horaire
     * @param agencyId
     * @param exceptionId
     * @returns void
     * @throws ApiError
     */
    public static removeException(
        agencyId: string,
        exceptionId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/agencies/{agencyId}/schedule/exceptions/{exceptionId}',
            path: {
                'agencyId': agencyId,
                'exceptionId': exceptionId,
            },
        });
    }
}

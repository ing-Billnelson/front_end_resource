/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Mise à jour partielle du profil Business Actor — null = champ non modifié
 */
export type UpdateActorRequest = {
    name?: string;
    niu?: string;
    tradeRegistryNumber?: string;
    website?: string;
    contactPhone?: string;
    privateAddress?: string;
    businessAddress?: string;
    businessProfile?: string;
    /**
     * UUID de l'avatar
     */
    photoId?: string;
};


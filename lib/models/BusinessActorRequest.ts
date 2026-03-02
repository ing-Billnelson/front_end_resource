/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Données pour la création ou mise à jour d'un profil Business Actor
 */
export type BusinessActorRequest = {
    /**
     * Nom légal de l'entreprise ou nom de l'entrepreneur
     */
    name?: string;
    /**
     * Numéro d'Identification Unique (NIU) attribué par la DGI Cameroun
     */
    niu?: string;
    /**
     * Numéro au Registre du Commerce (RC) – Tribunal de Douala
     */
    tradeRegistryNumber?: string;
    /**
     * Site web de l'entreprise
     */
    website?: string;
    /**
     * Téléphone professionnel au format international
     */
    contactPhone?: string;
    /**
     * Adresse personnelle
     */
    privateAddress?: string;
    /**
     * Siège social de l'entreprise
     */
    businessAddress?: string;
    /**
     * Description de l'activité ou du profil
     */
    businessProfile?: string;
};


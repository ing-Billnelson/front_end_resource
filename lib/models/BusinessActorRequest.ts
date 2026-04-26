/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Données pour la création du profil Business Actor
 */
export type BusinessActorRequest = {
    /**
     * Nom légal : raison sociale (SARL, SA, SAS) ou nom de l'entrepreneur individuel
     */
    name: string;
    /**
     * Numéro d'Identification Unique (NIU) — attribué par la DGI Cameroun
     */
    niu?: string;
    /**
     * Numéro au Registre du Commerce et du Crédit Mobilier (RCCM)
     */
    tradeRegistryNumber?: string;
    website?: string;
    /**
     * Téléphone professionnel au format international E.164
     */
    contactPhone?: string;
    /**
     * Adresse personnelle du dirigeant
     */
    privateAddress?: string;
    /**
     * Siège social de l'entreprise
     */
    businessAddress?: string;
    /**
     * Description de l'activité principale
     */
    businessProfile?: string;
    /**
     * UUID du fichier uploadé via POST /files
     */
    photoId?: string;
};


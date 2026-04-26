/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Données requises pour créer ou mettre à jour une organisation
 */
export type CreateOrganizationRequest = {
    /**
     * Nom légal de l'organisation
     */
    name?: string;
    /**
     * Secteur d'activité
     */
    serviceType?: string;
    /**
     * Email de contact principal
     */
    email?: string;
    /**
     * Description courte de l'activité
     */
    description?: string;
    /**
     * Site web
     */
    websiteUrl?: string;
    /**
     * Réseaux sociaux (JSON stringifié)
     */
    socialNetwork?: string;
    /**
     * Forme juridique
     */
    legalForm?: string;
    /**
     * Nom du dirigeant (CEO / Gérant)
     */
    ceoName?: string;
    /**
     * Numéro de registre de commerce
     */
    businessRegistrationNumber?: string;
    /**
     * Numéro fiscal / NUI
     */
    taxNumber?: string;
    /**
     * Capital social en XAF
     */
    capitalShare?: number;
    /**
     * Année de fondation
     */
    yearFounded?: number;
    /**
     * Nombre d'employés
     */
    numberOfEmployees?: number;
};


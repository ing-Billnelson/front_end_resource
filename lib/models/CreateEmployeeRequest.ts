/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Données requises pour créer un nouvel employé
 */
export type CreateEmployeeRequest = {
    /**
     * Prénom de l'employé
     */
    firstName?: string;
    /**
     * Nom de famille
     */
    lastName?: string;
    /**
     * Adresse email professionnelle
     */
    email?: string;
    /**
     * Mot de passe initial défini par le RH (l'employé devra le changer à la première connexion)
     */
    password?: string;
    /**
     * ID du rôle à assigner
     */
    roleId?: string;
    /**
     * ID de l'agence de rattachement (optionnel) – ex: Agence de Bonabéri
     */
    agencyId?: string;
    /**
     * Liste d'ID de permissions pour créer un rôle personnalisé à la volée (optionnel)
     */
    permissionIds?: Array<string>;
};


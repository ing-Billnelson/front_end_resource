/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Représente un membre (employé) d'une organisation avec son rôle et ses informations de contexte
 */
export type OrganizationMember = {
    /**
     * Identifiant unique du lien de membership
     */
    id?: string;
    /**
     * Identifiant de l'organisation à laquelle appartient ce membre
     */
    organizationId?: string;
    /**
     * Identifiant du compte utilisateur lié
     */
    userId?: string;
    /**
     * Email professionnel de l'employé
     */
    userEmail?: string;
    /**
     * Prénom
     */
    userFirstName?: string;
    /**
     * Nom de famille
     */
    userLastName?: string;
    /**
     * Numéro de téléphone direct de l'employé
     */
    phoneNumber?: string;
    /**
     * Agence de rattachement (null = siège / portée globale)
     */
    agencyId?: string;
    /**
     * Nom de l'agence de rattachement
     */
    agencyName?: string;
    /**
     * Intitulé du poste
     */
    jobTitle?: string;
    /**
     * Département / service
     */
    department?: string;
    /**
     * Type de contrat
     */
    employmentType?: OrganizationMember.employmentType;
    /**
     * Identifiant du rôle attribué
     */
    roleId?: string;
    /**
     * Nom du rôle
     */
    roleName?: string;
    roleDescription?: string;
    joinedAt?: string;
    updatedAt?: string;
    active?: boolean;
    isActive?: boolean;
    jobTitle?: string;
    department?: string;
    phoneNumber?: string;
    employmentType?: 'FULL_TIME' | 'PART_TIME' | 'CONTRACTOR' | 'INTERN';
    matricule?: string;
    permissions?: string[];
};

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Création avec mot de passe explicite
 */
export type CreateEmployeeRequest = {
    firstName: string;
    lastName: string;
    email: string;
    /**
     * Mot de passe initial (min. 8 caractères recommandé). L'employé devra le changer.
     */
    password: string;
    /**
     * Rôle à assigner. Ignoré si permissionIds est fourni (rôle custom créé à la volée).
     */
    roleId?: string;
    /**
     * Agence de rattachement. null = Admin global.
     */
    agencyId?: string;
    /**
     * Liste de permissions pour créer un rôle personnalisé. Si fourni, roleId est ignoré.
     */
    permissionIds?: Array<string>;
    jobTitle?: string;
    department?: string;
    phoneNumber?: string;
    employmentType?: CreateEmployeeRequest.employmentType;
};
export namespace CreateEmployeeRequest {
    export enum employmentType {
        FULL_TIME = 'FULL_TIME',
        PART_TIME = 'PART_TIME',
        CONTRACTOR = 'CONTRACTOR',
        INTERN = 'INTERN',
    }
}


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Mise à jour partielle d'un membre — seuls les champs non-null sont appliqués
 */
export type UpdateEmployeeRequest = {
    /**
     * Nouveau rôle (optionnel)
     */
    roleId?: string;
    /**
     * Nouvelle agence (optionnel)
     */
    agencyId?: string;
    jobTitle?: string;
    department?: string;
    phoneNumber?: string;
    employmentType?: UpdateEmployeeRequest.employmentType;
};
export namespace UpdateEmployeeRequest {
    export enum employmentType {
        FULL_TIME = 'FULL_TIME',
        PART_TIME = 'PART_TIME',
        CONTRACTOR = 'CONTRACTOR',
        INTERN = 'INTERN',
    }
}


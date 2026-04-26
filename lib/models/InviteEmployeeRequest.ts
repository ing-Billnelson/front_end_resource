/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Invitation email-first : le mot de passe est généré automatiquement
 */
export type InviteEmployeeRequest = {
    firstName: string;
    lastName: string;
    email: string;
    /**
     * Rôle à assigner — obtenu via GET /employees/roles
     */
    roleId: string;
    /**
     * Agence de rattachement. null = portée organisation entière (Admin global)
     */
    agencyId?: string;
    jobTitle?: string;
    department?: string;
    phoneNumber?: string;
    /**
     * FULL_TIME | PART_TIME | CONTRACTOR | INTERN
     */
    employmentType?: InviteEmployeeRequest.employmentType;
};
export namespace InviteEmployeeRequest {
    /**
     * FULL_TIME | PART_TIME | CONTRACTOR | INTERN
     */
    export enum employmentType {
        FULL_TIME = 'FULL_TIME',
        PART_TIME = 'PART_TIME',
        CONTRACTOR = 'CONTRACTOR',
        INTERN = 'INTERN',
    }
}


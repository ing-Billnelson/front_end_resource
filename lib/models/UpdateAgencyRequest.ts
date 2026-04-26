/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Mise à jour partielle d'une agence — null = champ non modifié
 */
export type UpdateAgencyRequest = {
    name?: string;
    shortName?: string;
    type?: UpdateAgencyRequest.type;
    address?: string;
    city?: string;
    country?: string;
    timezone?: string;
    phone?: string;
    email?: string;
    description?: string;
    /**
     * true = promouvoir en siège social (impossible si un HQ existe déjà)
     */
    isHeadquarter?: boolean;
};
export namespace UpdateAgencyRequest {
    export enum type {
        HQ = 'HQ',
        WAREHOUSE = 'WAREHOUSE',
        POS = 'POS',
        OFFICE = 'OFFICE',
    }
}


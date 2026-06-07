/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateMedicalVisitRequest = {
    employeeId?: string;
    dateVisite?: string;
    medecin?: string;
    resultatAptitude?: CreateMedicalVisitRequest.resultatAptitude;
    restrictions?: string;
    prochaineEcheance?: string;
    certificatFileId?: string;
};
export namespace CreateMedicalVisitRequest {
    export enum resultatAptitude {
        APTE = 'APTE',
        APTE_AVEC_RESTRICTIONS = 'APTE_AVEC_RESTRICTIONS',
        INAPTE_TEMPORAIRE = 'INAPTE_TEMPORAIRE',
    }
}


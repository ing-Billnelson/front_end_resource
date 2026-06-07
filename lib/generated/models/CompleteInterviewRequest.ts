/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CompleteInterviewRequest = {
    notes?: string;
    resultat?: CompleteInterviewRequest.resultat;
};
export namespace CompleteInterviewRequest {
    export enum resultat {
        PENDING = 'PENDING',
        PASS = 'PASS',
        FAIL = 'FAIL',
    }
}


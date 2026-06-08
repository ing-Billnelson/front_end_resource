/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateLedgerRequest = {
    code: string;
    label: string;
    type: CreateLedgerRequest.type;
    organizationId: string;
};
export namespace CreateLedgerRequest {
    export enum type {
        ACH = 'ACH',
        VEN = 'VEN',
        BQ = 'BQ',
        CAISSE = 'CAISSE',
        OD = 'OD',
    }
}


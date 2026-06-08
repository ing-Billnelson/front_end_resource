/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type LedgerResponse = {
    id?: string;
    code?: string;
    label?: string;
    type?: LedgerResponse.type;
    organizationId?: string;
};
export namespace LedgerResponse {
    export enum type {
        ACH = 'ACH',
        VEN = 'VEN',
        BQ = 'BQ',
        CAISSE = 'CAISSE',
        OD = 'OD',
    }
}


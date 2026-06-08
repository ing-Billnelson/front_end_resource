/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AccountResponse = {
    id?: string;
    accountNumber?: string;
    label?: string;
    sense?: AccountResponse.sense;
    usable?: boolean;
    organizationId?: string;
};
export namespace AccountResponse {
    export enum sense {
        DEBIT = 'DEBIT',
        CREDIT = 'CREDIT',
        NONE = 'NONE',
    }
}


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CounterpartRequest = {
    accountId: string;
    sense: CounterpartRequest.sense;
    amountType: CounterpartRequest.amountType;
    ledgerId?: string;
    requiresThirdParty?: boolean;
};
export namespace CounterpartRequest {
    export enum sense {
        DEBIT = 'DEBIT',
        CREDIT = 'CREDIT',
        NONE = 'NONE',
    }
    export enum amountType {
        HT = 'HT',
        TTC = 'TTC',
        TVA = 'TVA',
        PAU = 'PAU',
    }
}


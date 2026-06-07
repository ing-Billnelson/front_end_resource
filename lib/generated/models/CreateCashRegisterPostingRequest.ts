/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateCashRegisterPostingRequest = {
    registerReference: string;
    registerId?: string;
    registerAccountId?: string;
    registerAccountNumber?: string;
    amount: number;
    currency: string;
    postingType: string;
    sessionId?: string;
    movementId?: string;
    counterpartyAccountNumber?: string;
    note?: string;
};


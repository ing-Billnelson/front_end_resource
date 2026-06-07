/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateMovementRequest = {
    sessionId?: string;
    registerId?: string;
    accountId?: string;
    type: string;
    amount: number;
    currency: string;
    reference: string;
    counterpartyActorId?: string;
    counterpartyThirdPartyId?: string;
    note?: string;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type RegisterBankTransactionRequest = {
    organizationId: string;
    bankAccountId: string;
    referenceNumber?: string;
    transactionType: string;
    transactionDate: string;
    amount: number;
    description: string;
};


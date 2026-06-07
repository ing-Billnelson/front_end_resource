/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdateThirdPartyRequest = {
    code: string;
    name: string;
    roles: Array<string>;
    accountingAccount?: string;
    segment?: string;
    qualificationScore?: number;
    enabled?: boolean;
    prospect?: boolean;
    type?: string;
    legalForm?: string;
    uniqueIdentificationNumber?: string;
    tradeRegistrationNumber?: string;
    acronym?: string;
    longName?: string;
    logoUri?: string;
    logoId?: string;
    accountingAccountNumbers?: Array<string>;
    authorizedPaymentMethods?: Array<string>;
    authorizedCreditLimit?: number;
    maxDiscountRate?: number;
    vatSubject?: boolean;
    operationsBalance?: number;
    openingBalance?: number;
    payTermNumber?: number;
    payTermType?: string;
    thirdPartyFamily?: string;
    classification?: string;
    taxNumber?: string;
};


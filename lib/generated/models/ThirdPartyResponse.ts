/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ThirdPartyResponse = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    partyType?: ThirdPartyResponse.partyType;
    partyId?: string;
    code?: string;
    enabled?: boolean;
    referenceCode?: string;
    displayName?: string;
    roles?: Array<string>;
    prospect?: boolean;
    accountingAccount?: string;
    segment?: string;
    qualificationScore?: number;
    lastContactedAt?: string;
    nextFollowUpAt?: string;
    followUpStatus?: string;
    active?: boolean;
    convertedAt?: string;
    type?: string;
    legalForm?: string;
    uniqueIdentificationNumber?: string;
    tradeRegistrationNumber?: string;
    name?: string;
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
    loyaltyPoints?: number;
    loyaltyPointsUsed?: number;
    loyaltyPointsExpired?: number;
    deletedAt?: string;
};
export namespace ThirdPartyResponse {
    export enum partyType {
        ACTOR = 'ACTOR',
        ORGANIZATION = 'ORGANIZATION',
    }
}


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PartyRef } from './PartyRef';
export type ThirdParty = {
    id?: string;
    tenantId?: string;
    createdAt?: string;
    updatedAt?: string;
    organizationId?: string;
    agencyId?: string;
    partyRef?: PartyRef;
    code?: string;
    roles?: Array<string>;
    prospect?: boolean;
    segment?: string;
    qualificationScore?: number;
    lastContactedAt?: string;
    nextFollowUpAt?: string;
    followUpStatus?: string;
    active?: boolean;
    convertedAt?: string;
    type?: ThirdParty.type;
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
    shortName?: string;
    description?: string;
    accountingAccount?: string;
    bankAccountNumber?: string;
    tradeRegistryNumber?: string;
    vatNumber?: string;
    businessSector?: ThirdParty.businessSector;
    companySize?: ThirdParty.companySize;
    email?: string;
    phoneNumber?: string;
    website?: string;
    preferredChannel?: ThirdParty.preferredChannel;
    logoUrl?: string;
    notes?: string;
    fax?: string;
    contact?: string;
    nui?: string;
    formeJuridique?: string;
    address?: string;
    addressComplement?: string;
    postalCode?: string;
    city?: string;
    country?: string;
    linkedMemberId?: string;
    linkedOrganizationId?: string;
    internal?: boolean;
};
export namespace ThirdParty {
    export enum type {
        INDIVIDUAL = 'INDIVIDUAL',
        COMPANY = 'COMPANY',
        RESELLER = 'RESELLER',
        CUSTOMER = 'CUSTOMER',
        PROSPECT = 'PROSPECT',
        SALES_AGENT = 'SALES_AGENT',
        SUPPLIER = 'SUPPLIER',
    }
    export enum businessSector {
        IT = 'IT',
        FINANCE = 'FINANCE',
        HEALTH = 'HEALTH',
        INDUSTRY = 'INDUSTRY',
        COMMERCE = 'COMMERCE',
    }
    export enum companySize {
        MICRO = 'MICRO',
        SME = 'SME',
        ETI = 'ETI',
        LARGE = 'LARGE',
    }
    export enum preferredChannel {
        EMAIL = 'EMAIL',
        PHONE = 'PHONE',
        MAIL = 'MAIL',
        IN_PERSON = 'IN_PERSON',
    }
}


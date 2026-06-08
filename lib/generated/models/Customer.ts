/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PartyRef } from './PartyRef';
export type Customer = {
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
    type?: Customer.type;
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
    businessSector?: Customer.businessSector;
    companySize?: Customer.companySize;
    email?: string;
    phoneNumber?: string;
    website?: string;
    preferredChannel?: Customer.preferredChannel;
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
    customerSegment?: Customer.customerSegment;
    creditLimit?: number;
    acquisitionChannel?: Customer.acquisitionChannel;
    customerVatNumber?: string;
    retailSale?: boolean;
    semiWholesale?: boolean;
    wholesale?: boolean;
    superWholesale?: boolean;
    ohadaType?: Customer.ohadaType;
    siret?: string;
    familleClient?: string;
    internal?: boolean;
};
export namespace Customer {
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
    export enum customerSegment {
        INDIVIDUAL = 'INDIVIDUAL',
        COMPANY = 'COMPANY',
        RESELLER = 'RESELLER',
    }
    export enum acquisitionChannel {
        WEB = 'WEB',
        NETWORK = 'NETWORK',
        RECOMMENDATION = 'RECOMMENDATION',
        PROSPECT_CONVERSION = 'PROSPECT_CONVERSION',
    }
    export enum ohadaType {
        ORDINARY = 'ORDINARY',
        STATE = 'STATE',
        GROUP = 'GROUP',
        DOUBTFUL = 'DOUBTFUL',
        MISC = 'MISC',
    }
}


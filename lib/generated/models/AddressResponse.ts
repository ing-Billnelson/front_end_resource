/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AddressResponse = {
    id?: string;
    tenantId?: string;
    addressableType?: AddressResponse.addressableType;
    addressableId?: string;
    type?: AddressResponse.type;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    locality?: string;
    countryId?: string;
    zipCode?: string;
    postalCode?: string;
    poBox?: string;
    isDefault?: boolean;
    neighborhood?: string;
    informalDescription?: string;
    latitude?: number;
    longitude?: number;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string;
};
export namespace AddressResponse {
    export enum addressableType {
        ACTOR = 'ACTOR',
        ORGANIZATION = 'ORGANIZATION',
        AGENCY = 'AGENCY',
        THIRD_PARTY = 'THIRD_PARTY',
        RESOURCE = 'RESOURCE',
    }
    export enum type {
        HOME = 'HOME',
        WORK = 'WORK',
        BILLING = 'BILLING',
        DELIVERY = 'DELIVERY',
        REGISTERED = 'REGISTERED',
        HEADQUARTER = 'HEADQUARTER',
        OTHER = 'OTHER',
    }
}


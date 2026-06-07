/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type NestedAddressRequest = {
    type: NestedAddressRequest.type;
    addressLine1: string;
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
};
export namespace NestedAddressRequest {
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


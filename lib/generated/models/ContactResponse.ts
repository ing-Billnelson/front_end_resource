/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ContactResponse = {
    id?: string;
    tenantId?: string;
    contactableType?: ContactResponse.contactableType;
    contactableId?: string;
    firstName?: string;
    lastName?: string;
    title?: string;
    isEmailVerified?: boolean;
    isPhoneNumberVerified?: boolean;
    isFavorite?: boolean;
    phoneNumber?: string;
    secondaryPhoneNumber?: string;
    faxNumber?: string;
    email?: string;
    secondaryEmail?: string;
    emailVerifiedAt?: string;
    phoneVerifiedAt?: string;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string;
};
export namespace ContactResponse {
    export enum contactableType {
        ACTOR = 'ACTOR',
        ORGANIZATION = 'ORGANIZATION',
        AGENCY = 'AGENCY',
        THIRD_PARTY = 'THIRD_PARTY',
        RESOURCE = 'RESOURCE',
    }
}


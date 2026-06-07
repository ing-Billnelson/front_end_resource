/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ThirdPartySearchResponse = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    partyType?: ThirdPartySearchResponse.partyType;
    partyId?: string;
    code?: string;
    name?: string;
    type?: string;
    longName?: string;
    roles?: Array<string>;
    prospect?: boolean;
    segment?: string;
    qualificationScore?: number;
    enabled?: boolean;
    followUpStatus?: string;
    referenceCode?: string;
    displayName?: string;
    active?: boolean;
};
export namespace ThirdPartySearchResponse {
    export enum partyType {
        ACTOR = 'ACTOR',
        ORGANIZATION = 'ORGANIZATION',
    }
}


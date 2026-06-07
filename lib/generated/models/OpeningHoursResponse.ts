/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type OpeningHoursResponse = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    agencyId?: string;
    dayOfWeek?: OpeningHoursResponse.dayOfWeek;
    opensAt?: string;
    closesAt?: string;
    closed?: boolean;
};
export namespace OpeningHoursResponse {
    export enum dayOfWeek {
        MONDAY = 'MONDAY',
        TUESDAY = 'TUESDAY',
        WEDNESDAY = 'WEDNESDAY',
        THURSDAY = 'THURSDAY',
        FRIDAY = 'FRIDAY',
        SATURDAY = 'SATURDAY',
        SUNDAY = 'SUNDAY',
    }
}


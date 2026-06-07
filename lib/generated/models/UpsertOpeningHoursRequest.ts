/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpsertOpeningHoursRequest = {
    organizationId: string;
    agencyId: string;
    dayOfWeek: UpsertOpeningHoursRequest.dayOfWeek;
    opensAt?: string;
    closesAt?: string;
    closed?: boolean;
};
export namespace UpsertOpeningHoursRequest {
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


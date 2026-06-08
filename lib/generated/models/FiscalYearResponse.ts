/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type FiscalYearResponse = {
    id?: string;
    code?: string;
    startDate?: string;
    endDate?: string;
    status?: FiscalYearResponse.status;
    organizationId?: string;
};
export namespace FiscalYearResponse {
    export enum status {
        OPEN = 'OPEN',
        CLOSED = 'CLOSED',
    }
}


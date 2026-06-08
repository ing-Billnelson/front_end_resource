/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AccountingPeriodResponse = {
    id?: string;
    fiscalYearId?: string;
    startDate?: string;
    endDate?: string;
    status?: AccountingPeriodResponse.status;
    organizationId?: string;
};
export namespace AccountingPeriodResponse {
    export enum status {
        OPEN = 'OPEN',
        CLOSED = 'CLOSED',
    }
}


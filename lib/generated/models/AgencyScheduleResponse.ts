/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OpeningHoursExceptionResponse } from './OpeningHoursExceptionResponse';
import type { OpeningHoursResponse } from './OpeningHoursResponse';
export type AgencyScheduleResponse = {
    regularRules?: Array<OpeningHoursResponse>;
    upcomingExceptions?: Array<OpeningHoursExceptionResponse>;
};


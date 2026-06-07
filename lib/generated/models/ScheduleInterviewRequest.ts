/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ScheduleInterviewRequest = {
    applicationId?: string;
    type?: ScheduleInterviewRequest.type;
    dateHeure?: string;
    lieu?: string;
    interviewerPartyId?: string;
    interviewerDisplayName?: string;
};
export namespace ScheduleInterviewRequest {
    export enum type {
        RH = 'RH',
        TECHNIQUE = 'TECHNIQUE',
        FINAL = 'FINAL',
    }
}


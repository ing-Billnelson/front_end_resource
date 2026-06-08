/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateGalleryEventRequest = {
    organizationId: string;
    artistProfileId: string;
    name: string;
    description?: string;
    posterFileId?: string;
    startAt: string;
    endAt: string;
    location: string;
    type: CreateGalleryEventRequest.type;
    maxCapacity?: number;
    ticketPrice?: number;
};
export namespace CreateGalleryEventRequest {
    export enum type {
        EXHIBITION = 'EXHIBITION',
        OPENING = 'OPENING',
        WORKSHOP = 'WORKSHOP',
        SHOWCASE = 'SHOWCASE',
        LIVE_SESSION = 'LIVE_SESSION',
    }
}


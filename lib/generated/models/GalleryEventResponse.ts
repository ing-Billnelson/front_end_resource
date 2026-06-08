/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type GalleryEventResponse = {
    id?: string;
    organizationId?: string;
    artistProfileId?: string;
    name?: string;
    description?: string;
    posterFileId?: string;
    startAt?: string;
    endAt?: string;
    location?: string;
    type?: GalleryEventResponse.type;
    maxCapacity?: number;
    reservedCount?: number;
    ticketPrice?: number;
    status?: GalleryEventResponse.status;
    createdAt?: string;
    updatedAt?: string;
};
export namespace GalleryEventResponse {
    export enum type {
        EXHIBITION = 'EXHIBITION',
        OPENING = 'OPENING',
        WORKSHOP = 'WORKSHOP',
        SHOWCASE = 'SHOWCASE',
        LIVE_SESSION = 'LIVE_SESSION',
    }
    export enum status {
        DRAFT = 'DRAFT',
        PUBLISHED = 'PUBLISHED',
        FULL = 'FULL',
        CANCELLED = 'CANCELLED',
        COMPLETED = 'COMPLETED',
    }
}


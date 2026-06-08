/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type GalleryReservationResponse = {
    id?: string;
    eventId?: string;
    userId?: string;
    status?: GalleryReservationResponse.status;
    createdAt?: string;
    updatedAt?: string;
};
export namespace GalleryReservationResponse {
    export enum status {
        PENDING = 'PENDING',
        CONFIRMED = 'CONFIRMED',
        CANCELLED = 'CANCELLED',
    }
}


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseGalleryEventResponse } from '../models/ApiResponseGalleryEventResponse';
import type { ApiResponseGalleryReservationResponse } from '../models/ApiResponseGalleryReservationResponse';
import type { ApiResponseGalleryTicketResponse } from '../models/ApiResponseGalleryTicketResponse';
import type { ApiResponseListGalleryEventResponse } from '../models/ApiResponseListGalleryEventResponse';
import type { ApiResponseListGalleryReservationResponse } from '../models/ApiResponseListGalleryReservationResponse';
import type { CreateGalleryEventRequest } from '../models/CreateGalleryEventRequest';
import type { ValidateGalleryTicketRequest } from '../models/ValidateGalleryTicketRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class GalleryEventControllerService {
    /**
     * @returns ApiResponseListGalleryEventResponse OK
     * @throws ApiError
     */
    public static listEvents({
        organizationId,
        artistProfileId,
    }: {
        organizationId?: string,
        artistProfileId?: string,
    }): CancelablePromise<ApiResponseListGalleryEventResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/events',
            query: {
                'organizationId': organizationId,
                'artistProfileId': artistProfileId,
            },
        });
    }
    /**
     * @returns ApiResponseGalleryEventResponse OK
     * @throws ApiError
     */
    public static createEvent({
        requestBody,
    }: {
        requestBody: CreateGalleryEventRequest,
    }): CancelablePromise<ApiResponseGalleryEventResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/events',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListGalleryReservationResponse OK
     * @throws ApiError
     */
    public static listReservations({
        eventId,
    }: {
        eventId: string,
    }): CancelablePromise<ApiResponseListGalleryReservationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/events/{eventId}/reservations',
            path: {
                'eventId': eventId,
            },
        });
    }
    /**
     * @returns ApiResponseGalleryReservationResponse OK
     * @throws ApiError
     */
    public static reserveEvent({
        eventId,
    }: {
        eventId: string,
    }): CancelablePromise<ApiResponseGalleryReservationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/events/{eventId}/reservations',
            path: {
                'eventId': eventId,
            },
        });
    }
    /**
     * @returns ApiResponseGalleryTicketResponse OK
     * @throws ApiError
     */
    public static validateTicket({
        requestBody,
    }: {
        requestBody: ValidateGalleryTicketRequest,
    }): CancelablePromise<ApiResponseGalleryTicketResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/yowpainter/events/tickets/validate',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseGalleryEventResponse OK
     * @throws ApiError
     */
    public static getEvent({
        eventId,
    }: {
        eventId: string,
    }): CancelablePromise<ApiResponseGalleryEventResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/yowpainter/events/{eventId}',
            path: {
                'eventId': eventId,
            },
        });
    }
}

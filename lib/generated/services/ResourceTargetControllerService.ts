/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListResourceAssignmentResponse } from '../models/ApiResponseListResourceAssignmentResponse';
import type { ApiResponseListResourceReservationResponse } from '../models/ApiResponseListResourceReservationResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ResourceTargetControllerService {
    /**
     * @returns ApiResponseListResourceReservationResponse OK
     * @throws ApiError
     */
    public static listPhysicalSpaceReservations({
        spaceId,
    }: {
        spaceId: string,
    }): CancelablePromise<ApiResponseListResourceReservationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/physical-spaces/{spaceId}/resources/reservations',
            path: {
                'spaceId': spaceId,
            },
        });
    }
    /**
     * @returns ApiResponseListResourceAssignmentResponse OK
     * @throws ApiError
     */
    public static listPhysicalSpaceAssignments({
        spaceId,
    }: {
        spaceId: string,
    }): CancelablePromise<ApiResponseListResourceAssignmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/physical-spaces/{spaceId}/resources/assignments',
            path: {
                'spaceId': spaceId,
            },
        });
    }
    /**
     * @returns ApiResponseListResourceReservationResponse OK
     * @throws ApiError
     */
    public static listOrganizationReservations({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListResourceReservationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/resources/reservations',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseListResourceAssignmentResponse OK
     * @throws ApiError
     */
    public static listOrganizationAssignments({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListResourceAssignmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/resources/assignments',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseListResourceReservationResponse OK
     * @throws ApiError
     */
    public static listAgencyReservations({
        agencyId,
    }: {
        agencyId: string,
    }): CancelablePromise<ApiResponseListResourceReservationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/agencies/{agencyId}/resources/reservations',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseListResourceAssignmentResponse OK
     * @throws ApiError
     */
    public static listAgencyAssignments({
        agencyId,
    }: {
        agencyId: string,
    }): CancelablePromise<ApiResponseListResourceAssignmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/agencies/{agencyId}/resources/assignments',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseListResourceReservationResponse OK
     * @throws ApiError
     */
    public static listActorReservations({
        actorId,
    }: {
        actorId: string,
    }): CancelablePromise<ApiResponseListResourceReservationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/actors/{actorId}/resources/reservations',
            path: {
                'actorId': actorId,
            },
        });
    }
    /**
     * @returns ApiResponseListResourceAssignmentResponse OK
     * @throws ApiError
     */
    public static listActorAssignments({
        actorId,
    }: {
        actorId: string,
    }): CancelablePromise<ApiResponseListResourceAssignmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/actors/{actorId}/resources/assignments',
            path: {
                'actorId': actorId,
            },
        });
    }
}

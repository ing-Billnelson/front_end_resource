/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListOpeningHoursResponse } from '../models/ApiResponseListOpeningHoursResponse';
import type { ApiResponseOpeningHoursResponse } from '../models/ApiResponseOpeningHoursResponse';
import type { UpsertOpeningHoursRequest } from '../models/UpsertOpeningHoursRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OpeningHoursControllerService {
    /**
     * @returns ApiResponseOpeningHoursResponse OK
     * @throws ApiError
     */
    public static upsert({
        requestBody,
    }: {
        requestBody: UpsertOpeningHoursRequest,
    }): CancelablePromise<ApiResponseOpeningHoursResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/opening-hours',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListOpeningHoursResponse OK
     * @throws ApiError
     */
    public static listByAgency1({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId: string,
    }): CancelablePromise<ApiResponseListOpeningHoursResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/opening-hours/{organizationId}/agencies/{agencyId}',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
}

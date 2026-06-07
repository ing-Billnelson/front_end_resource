/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseThirdPartyResponse } from '../models/ApiResponseThirdPartyResponse';
import type { EnsureActorFinancialProfileRequest } from '../models/EnsureActorFinancialProfileRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ActorFinancialProfileControllerService {
    /**
     * @returns ApiResponseThirdPartyResponse OK
     * @throws ApiError
     */
    public static ensureFinancialProfile({
        actorId,
        requestBody,
    }: {
        actorId: string,
        requestBody: EnsureActorFinancialProfileRequest,
    }): CancelablePromise<ApiResponseThirdPartyResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/third-parties/actors/{actorId}/financial-profile',
            path: {
                'actorId': actorId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

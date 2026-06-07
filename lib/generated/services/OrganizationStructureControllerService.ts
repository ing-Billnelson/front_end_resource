/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAgencyAffiliationResponse } from '../models/ApiResponseAgencyAffiliationResponse';
import type { ApiResponseAgencyDomainResponse } from '../models/ApiResponseAgencyDomainResponse';
import type { ApiResponseCertificationResponse } from '../models/ApiResponseCertificationResponse';
import type { ApiResponseListAgencyAffiliationResponse } from '../models/ApiResponseListAgencyAffiliationResponse';
import type { ApiResponseListAgencyDomainResponse } from '../models/ApiResponseListAgencyDomainResponse';
import type { ApiResponseListCertificationResponse } from '../models/ApiResponseListCertificationResponse';
import type { ApiResponseListOrganizationActorResponse } from '../models/ApiResponseListOrganizationActorResponse';
import type { ApiResponseListOrganizationDomainResponse } from '../models/ApiResponseListOrganizationDomainResponse';
import type { ApiResponseListProposedActivityResponse } from '../models/ApiResponseListProposedActivityResponse';
import type { ApiResponseOrganizationActorResponse } from '../models/ApiResponseOrganizationActorResponse';
import type { ApiResponseOrganizationDomainResponse } from '../models/ApiResponseOrganizationDomainResponse';
import type { ApiResponseProposedActivityResponse } from '../models/ApiResponseProposedActivityResponse';
import type { CreateAgencyAffiliationRequest } from '../models/CreateAgencyAffiliationRequest';
import type { CreateCertificationRequest } from '../models/CreateCertificationRequest';
import type { CreateProposedActivityRequest } from '../models/CreateProposedActivityRequest';
import type { LinkAgencyDomainRequest } from '../models/LinkAgencyDomainRequest';
import type { LinkOrganizationActorRequest } from '../models/LinkOrganizationActorRequest';
import type { LinkOrganizationDomainRequest } from '../models/LinkOrganizationDomainRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OrganizationStructureControllerService {
    /**
     * @returns ApiResponseListOrganizationDomainResponse OK
     * @throws ApiError
     */
    public static listOrganizationDomains({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListOrganizationDomainResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/domains',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseOrganizationDomainResponse OK
     * @throws ApiError
     */
    public static linkOrganizationDomain({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: LinkOrganizationDomainRequest,
    }): CancelablePromise<ApiResponseOrganizationDomainResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/domains',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListCertificationResponse OK
     * @throws ApiError
     */
    public static listCertifications({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListCertificationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/certifications',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseCertificationResponse OK
     * @throws ApiError
     */
    public static createCertification({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: CreateCertificationRequest,
    }): CancelablePromise<ApiResponseCertificationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/certifications',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListOrganizationActorResponse OK
     * @throws ApiError
     */
    public static listOrganizationActors({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListOrganizationActorResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/actors',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseOrganizationActorResponse OK
     * @throws ApiError
     */
    public static linkOrganizationActor({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: LinkOrganizationActorRequest,
    }): CancelablePromise<ApiResponseOrganizationActorResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/actors',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListProposedActivityResponse OK
     * @throws ApiError
     */
    public static listActivities({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListProposedActivityResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/organizations/{organizationId}/activities',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseProposedActivityResponse OK
     * @throws ApiError
     */
    public static createActivity({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: CreateProposedActivityRequest,
    }): CancelablePromise<ApiResponseProposedActivityResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/organizations/{organizationId}/activities',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAgencyDomainResponse OK
     * @throws ApiError
     */
    public static listAgencyDomains({
        agencyId,
    }: {
        agencyId: string,
    }): CancelablePromise<ApiResponseListAgencyDomainResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/agencies/{agencyId}/domains',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseAgencyDomainResponse OK
     * @throws ApiError
     */
    public static linkAgencyDomain({
        agencyId,
        requestBody,
    }: {
        agencyId: string,
        requestBody: LinkAgencyDomainRequest,
    }): CancelablePromise<ApiResponseAgencyDomainResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/agencies/{agencyId}/domains',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListAgencyAffiliationResponse OK
     * @throws ApiError
     */
    public static listAgencyAffiliations({
        agencyId,
    }: {
        agencyId: string,
    }): CancelablePromise<ApiResponseListAgencyAffiliationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/agencies/{agencyId}/affiliations',
            path: {
                'agencyId': agencyId,
            },
        });
    }
    /**
     * @returns ApiResponseAgencyAffiliationResponse OK
     * @throws ApiError
     */
    public static createAgencyAffiliation({
        agencyId,
        requestBody,
    }: {
        agencyId: string,
        requestBody: CreateAgencyAffiliationRequest,
    }): CancelablePromise<ApiResponseAgencyAffiliationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/agencies/{agencyId}/affiliations',
            path: {
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

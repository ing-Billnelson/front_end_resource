/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseDocumentGovernanceOverview } from '../models/ApiResponseDocumentGovernanceOverview';
import type { ApiResponseListDocumentStatusView } from '../models/ApiResponseListDocumentStatusView';
import type { ApiResponsePolicyResponse } from '../models/ApiResponsePolicyResponse';
import type { ApiResponseReviewResponse } from '../models/ApiResponseReviewResponse';
import type { ReviewDocumentRequest } from '../models/ReviewDocumentRequest';
import type { UpsertPolicyRequest } from '../models/UpsertPolicyRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class DocumentGovernanceControllerService {
    /**
     * @returns ApiResponsePolicyResponse OK
     * @throws ApiError
     */
    public static upsertOrganizationPolicy1({
        organizationId,
        targetType,
        documentCategory,
        requestBody,
    }: {
        organizationId: string,
        targetType: string,
        documentCategory: string,
        requestBody: UpsertPolicyRequest,
    }): CancelablePromise<ApiResponsePolicyResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/document-governance/organizations/{organizationId}/policies/{targetType}/{documentCategory}',
            path: {
                'organizationId': organizationId,
                'targetType': targetType,
                'documentCategory': documentCategory,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponsePolicyResponse OK
     * @throws ApiError
     */
    public static upsertAgencyPolicy1({
        organizationId,
        agencyId,
        targetType,
        documentCategory,
        requestBody,
    }: {
        organizationId: string,
        agencyId: string,
        targetType: string,
        documentCategory: string,
        requestBody: UpsertPolicyRequest,
    }): CancelablePromise<ApiResponsePolicyResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/document-governance/organizations/{organizationId}/agencies/{agencyId}/policies/{targetType}/{documentCategory}',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
                'targetType': targetType,
                'documentCategory': documentCategory,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseReviewResponse OK
     * @throws ApiError
     */
    public static review1({
        documentLinkId,
        requestBody,
    }: {
        documentLinkId: string,
        requestBody: ReviewDocumentRequest,
    }): CancelablePromise<ApiResponseReviewResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/document-governance/documents/{documentLinkId}/reviews',
            path: {
                'documentLinkId': documentLinkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListDocumentStatusView OK
     * @throws ApiError
     */
    public static targetStatus({
        targetType,
        targetId,
    }: {
        targetType: string,
        targetId: string,
    }): CancelablePromise<ApiResponseListDocumentStatusView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/document-governance/targets/{targetType}/{targetId}',
            path: {
                'targetType': targetType,
                'targetId': targetId,
            },
        });
    }
    /**
     * @returns ApiResponseDocumentGovernanceOverview OK
     * @throws ApiError
     */
    public static overview2({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseDocumentGovernanceOverview> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/document-governance/organizations/{organizationId}/overview',
            path: {
                'organizationId': organizationId,
            },
        });
    }
}

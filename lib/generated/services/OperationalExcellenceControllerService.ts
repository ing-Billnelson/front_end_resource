/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseAgencyOperationalPilotageView } from '../models/ApiResponseAgencyOperationalPilotageView';
import type { ApiResponseAssetProfileResponse } from '../models/ApiResponseAssetProfileResponse';
import type { ApiResponseDocumentReviewResponse } from '../models/ApiResponseDocumentReviewResponse';
import type { ApiResponseGeneralizedInventoryCampaignResponse } from '../models/ApiResponseGeneralizedInventoryCampaignResponse';
import type { ApiResponseListTimelineEntryView } from '../models/ApiResponseListTimelineEntryView';
import type { ApiResponseOperationalComplianceOverview } from '../models/ApiResponseOperationalComplianceOverview';
import type { ApiResponseOrganizationOperationalPilotageView } from '../models/ApiResponseOrganizationOperationalPilotageView';
import type { ApproveDocumentRequest } from '../models/ApproveDocumentRequest';
import type { CommissionAssetRequest } from '../models/CommissionAssetRequest';
import type { CommissionSiteRequest } from '../models/CommissionSiteRequest';
import type { PrepareInventoryCampaignRequest } from '../models/PrepareInventoryCampaignRequest';
import type { RetireAssetRequest } from '../models/RetireAssetRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OperationalExcellenceControllerService {
    /**
     * @returns ApiResponseAssetProfileResponse OK
     * @throws ApiError
     */
    public static retireAsset1({
        resourceId,
        requestBody,
    }: {
        resourceId: string,
        requestBody: RetireAssetRequest,
    }): CancelablePromise<ApiResponseAssetProfileResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/operational-excellence/resources/{resourceId}/retire',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAssetProfileResponse OK
     * @throws ApiError
     */
    public static commissionAsset({
        resourceId,
        requestBody,
    }: {
        resourceId: string,
        requestBody: CommissionAssetRequest,
    }): CancelablePromise<ApiResponseAssetProfileResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/operational-excellence/resources/{resourceId}/commission',
            path: {
                'resourceId': resourceId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseGeneralizedInventoryCampaignResponse OK
     * @throws ApiError
     */
    public static prepareInventoryCampaign({
        organizationId,
        requestBody,
    }: {
        organizationId: string,
        requestBody: PrepareInventoryCampaignRequest,
    }): CancelablePromise<ApiResponseGeneralizedInventoryCampaignResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/operational-excellence/organizations/{organizationId}/inventory-campaigns/prepare',
            path: {
                'organizationId': organizationId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseAgencyOperationalPilotageView OK
     * @throws ApiError
     */
    public static commissionSite({
        organizationId,
        agencyId,
        requestBody,
    }: {
        organizationId: string,
        agencyId: string,
        requestBody: CommissionSiteRequest,
    }): CancelablePromise<ApiResponseAgencyOperationalPilotageView> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/operational-excellence/organizations/{organizationId}/agencies/{agencyId}/commission-site',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseDocumentReviewResponse OK
     * @throws ApiError
     */
    public static approveDocument({
        documentLinkId,
        requestBody,
    }: {
        documentLinkId: string,
        requestBody: ApproveDocumentRequest,
    }): CancelablePromise<ApiResponseDocumentReviewResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/administration/operational-excellence/documents/{documentLinkId}/approve',
            path: {
                'documentLinkId': documentLinkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListTimelineEntryView OK
     * @throws ApiError
     */
    public static timeline({
        organizationId,
        limit = 50,
    }: {
        organizationId: string,
        limit?: number,
    }): CancelablePromise<ApiResponseListTimelineEntryView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/operational-excellence/organizations/{organizationId}/timeline',
            path: {
                'organizationId': organizationId,
            },
            query: {
                'limit': limit,
            },
        });
    }
    /**
     * @returns ApiResponseOrganizationOperationalPilotageView OK
     * @throws ApiError
     */
    public static organizationPilotage({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseOrganizationOperationalPilotageView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/operational-excellence/organizations/{organizationId}/pilotage',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseOperationalComplianceOverview OK
     * @throws ApiError
     */
    public static compliance({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseOperationalComplianceOverview> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/operational-excellence/organizations/{organizationId}/compliance',
            path: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseAgencyOperationalPilotageView OK
     * @throws ApiError
     */
    public static agencyPilotage({
        organizationId,
        agencyId,
    }: {
        organizationId: string,
        agencyId: string,
    }): CancelablePromise<ApiResponseAgencyOperationalPilotageView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/administration/operational-excellence/organizations/{organizationId}/agencies/{agencyId}/pilotage',
            path: {
                'organizationId': organizationId,
                'agencyId': agencyId,
            },
        });
    }
}

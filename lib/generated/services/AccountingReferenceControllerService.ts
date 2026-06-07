/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AccountingReferenceDataView } from '../models/AccountingReferenceDataView';
import type { OrganizationSummaryView } from '../models/OrganizationSummaryView';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingReferenceControllerService {
    /**
     * @returns AccountingReferenceDataView OK
     * @throws ApiError
     */
    public static loadReportingReferenceData(): CancelablePromise<AccountingReferenceDataView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/reference-data/reporting',
        });
    }
    /**
     * @returns OrganizationSummaryView OK
     * @throws ApiError
     */
    public static listMyOrganizations1(): CancelablePromise<Array<OrganizationSummaryView>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/reference-data/organizations/my',
        });
    }
}

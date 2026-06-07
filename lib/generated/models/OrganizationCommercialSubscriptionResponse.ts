/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CommercialServiceQuotaResponse } from './CommercialServiceQuotaResponse';
import type { OrganizationServiceDependencyIssueResponse } from './OrganizationServiceDependencyIssueResponse';
import type { OrganizationServicesResponse } from './OrganizationServicesResponse';
export type OrganizationCommercialSubscriptionResponse = {
    organizationId?: string;
    planCode?: string;
    addOnCodes?: Array<string>;
    serviceCodes?: Array<string>;
    serviceQuotas?: Array<CommercialServiceQuotaResponse>;
    dependencyIssues?: Array<OrganizationServiceDependencyIssueResponse>;
    entitlements?: OrganizationServicesResponse;
};


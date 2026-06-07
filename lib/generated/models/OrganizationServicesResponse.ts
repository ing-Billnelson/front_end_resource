/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OrganizationServiceDependencyIssueResponse } from './OrganizationServiceDependencyIssueResponse';
import type { OrganizationServiceQuotaResponse } from './OrganizationServiceQuotaResponse';
export type OrganizationServicesResponse = {
    organizationId?: string;
    subscribedServices?: Array<string>;
    effectiveServices?: Array<string>;
    serviceQuotas?: Array<OrganizationServiceQuotaResponse>;
    dependencyIssues?: Array<OrganizationServiceDependencyIssueResponse>;
};


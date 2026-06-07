/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UserOrganizationAccessResponse } from './UserOrganizationAccessResponse';
export type DiscoveredLoginContextResponse = {
    contextId?: string;
    tenantId?: string;
    userId?: string;
    actorId?: string;
    organizations?: Array<UserOrganizationAccessResponse>;
};


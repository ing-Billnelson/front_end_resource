/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AssetPortfolioSnapshot = {
    scopeType?: string;
    scopeId?: string;
    organizationId?: string;
    agencyId?: string;
    totalResources?: number;
    assignedResources?: number;
    reservedResources?: number;
    openMaintenanceCount?: number;
    countsByStatus?: Record<string, number>;
    countsByCategory?: Record<string, number>;
};


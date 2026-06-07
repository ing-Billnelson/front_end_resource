/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { WorkspaceAssetSummary } from './WorkspaceAssetSummary';
import type { WorkspaceDocumentSummary } from './WorkspaceDocumentSummary';
import type { WorkspaceInventorySummary } from './WorkspaceInventorySummary';
import type { WorkspacePhysicalLayoutSummary } from './WorkspacePhysicalLayoutSummary';
import type { WorkspaceReadiness } from './WorkspaceReadiness';
export type ServiceWorkspaceView = {
    workspaceCode?: string;
    displayName?: string;
    description?: string;
    organizationId?: string;
    requiredServiceCodes?: Array<string>;
    subscribedServiceCodes?: Array<string>;
    missingServiceCodes?: Array<string>;
    activeAgencyCount?: number;
    activeOperationalAgencyCount?: number;
    activeWarehouseCount?: number;
    assets?: WorkspaceAssetSummary;
    inventory?: WorkspaceInventorySummary;
    physicalLayout?: WorkspacePhysicalLayoutSummary;
    documents?: WorkspaceDocumentSummary;
    readiness?: WorkspaceReadiness;
};


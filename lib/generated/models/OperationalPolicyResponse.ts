/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type OperationalPolicyResponse = {
    id?: string;
    organizationId?: string;
    agencyId?: string;
    assignmentRequiresApproval?: boolean;
    allowCrossAgencyAssetAssignment?: boolean;
    siteOpeningChecklistRequired?: boolean;
    mandatoryDocumentApproval?: boolean;
    inventoryVarianceTolerancePercent?: number;
    maintenanceAlertThresholdDays?: number;
    lowUtilizationThresholdPercent?: number;
    maxOpenInventoryCampaigns?: number;
    requireInventorySupervisorApproval?: boolean;
    automaticLifecycleEvents?: boolean;
    strictDocumentExpiry?: boolean;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CommissionAssetRequest = {
    physicalSpaceId?: string;
    ownerActorId?: string;
    supplierThirdPartyId?: string;
    assetClass: string;
    criticality: string;
    complianceStatus: string;
    acquisitionCost?: number;
    currentValue?: number;
    depreciationMethod: string;
    acquisitionDate?: string;
    warrantyUntil?: string;
    expectedRenewalDate?: string;
    lastComplianceCheckAt?: string;
    nextComplianceCheckAt?: string;
    maintenanceContractReference?: string;
    notes?: string;
};


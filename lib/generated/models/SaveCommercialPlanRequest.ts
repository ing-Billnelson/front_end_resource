/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CommercialServiceQuota } from './CommercialServiceQuota';
export type SaveCommercialPlanRequest = {
    code?: string;
    displayName?: string;
    description?: string;
    targetType?: string;
    packCodes?: Array<string>;
    serviceCodes?: Array<string>;
    compatibleAddOnCodes?: Array<string>;
    serviceQuotas?: Array<CommercialServiceQuota>;
};


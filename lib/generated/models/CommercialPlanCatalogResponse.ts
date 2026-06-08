/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CommercialServiceQuotaResponse } from './CommercialServiceQuotaResponse';
export type CommercialPlanCatalogResponse = {
    code?: string;
    displayName?: string;
    description?: string;
    targetType?: string;
    packCodes?: Array<string>;
    serviceCodes?: Array<string>;
    compatibleAddOnCodes?: Array<string>;
    serviceQuotas?: Array<CommercialServiceQuotaResponse>;
    systemDefault?: boolean;
};


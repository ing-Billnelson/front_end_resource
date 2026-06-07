/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CommercialServiceQuotaResponse } from './CommercialServiceQuotaResponse';
export type CommercialAddOnCatalogResponse = {
    code?: string;
    displayName?: string;
    description?: string;
    serviceCodes?: Array<string>;
    compatiblePlanCodes?: Array<string>;
    serviceQuotas?: Array<CommercialServiceQuotaResponse>;
};


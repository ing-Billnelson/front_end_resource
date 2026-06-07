/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateSalesOrderLineRequest } from './CreateSalesOrderLineRequest';
export type CreateSalesOrderRequest = {
    organizationId?: string;
    agencyId?: string;
    customerThirdPartyId?: string;
    productId?: string;
    orderNumber?: string;
    quantity?: number;
    unitPrice?: number;
    currency: string;
    lines?: Array<CreateSalesOrderLineRequest>;
};


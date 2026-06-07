/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SalesOrderLineResponse } from './SalesOrderLineResponse';
export type SalesOrderResponse = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    agencyId?: string;
    customerThirdPartyId?: string;
    productId?: string;
    orderNumber?: string;
    quantity?: number;
    unitPrice?: number;
    totalQuantity?: number;
    subtotalAmount?: number;
    totalAmount?: number;
    currency?: string;
    status?: string;
    lines?: Array<SalesOrderLineResponse>;
};


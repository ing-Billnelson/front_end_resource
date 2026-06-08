/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ProductSummaryView } from './ProductSummaryView';
export type CommercialDocumentLineView = {
    productId?: string;
    product?: ProductSummaryView;
    quantity?: number;
    unitPrice?: number;
    netAmount?: number;
    taxRate?: number;
    taxAmount?: number;
    lineAmount?: number;
};


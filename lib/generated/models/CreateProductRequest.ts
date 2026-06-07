/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateProductRequest = {
    organizationId: string;
    sku: string;
    name: string;
    familyCode: string;
    categoryCode?: string;
    variantLabel: string;
    barcode?: string;
    description?: string;
    unitPrice: number;
    currency: string;
    status?: string;
};


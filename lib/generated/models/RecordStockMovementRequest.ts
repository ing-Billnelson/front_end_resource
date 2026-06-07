/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type RecordStockMovementRequest = {
    organizationId: string;
    agencyId: string;
    productId: string;
    thirdPartyId?: string;
    referenceNumber?: string;
    sourceDocumentType?: string;
    sourceDocumentNumber?: string;
    movementType: string;
    quantity: number;
};


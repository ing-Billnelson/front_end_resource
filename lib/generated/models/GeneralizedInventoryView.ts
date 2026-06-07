/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ProductPositionView } from './ProductPositionView';
export type GeneralizedInventoryView = {
    scopeType?: string;
    scopeId?: string;
    organizationId?: string;
    agencyId?: string;
    catalogProductCount?: number;
    activeCatalogProductCount?: number;
    scopedProductCount?: number;
    validatedStockMovementCount?: number;
    draftStockMovementCount?: number;
    netQuantity?: number;
    inventorySessionCount?: number;
    validatedInventorySessionCount?: number;
    draftInventorySessionCount?: number;
    transformationCount?: number;
    validatedTransformationCount?: number;
    draftTransformationCount?: number;
    warehouseTransferCount?: number;
    requestedWarehouseTransferCount?: number;
    completedWarehouseTransferCount?: number;
    physicalSpaceCount?: number;
    activePhysicalSpaceCount?: number;
    resourceCount?: number;
    assignedResourceCount?: number;
    reservedResourceCount?: number;
    openMaintenanceCount?: number;
    documentCount?: number;
    stockMovementsByType?: Record<string, number>;
    productPositions?: Array<ProductPositionView>;
};


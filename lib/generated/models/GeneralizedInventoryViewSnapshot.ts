/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ProductPositionSnapshot } from './ProductPositionSnapshot';
export type GeneralizedInventoryViewSnapshot = {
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
    requestedTransferCount?: number;
    completedTransferCount?: number;
    physicalSpaceCount?: number;
    activePhysicalSpaceCount?: number;
    totalResources?: number;
    assignedResources?: number;
    reservedResources?: number;
    openMaintenanceCount?: number;
    documentCount?: number;
    movementCountsByType?: Record<string, number>;
    productPositions?: Array<ProductPositionSnapshot>;
};


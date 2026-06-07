/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AssetPortfolioSnapshot } from './AssetPortfolioSnapshot';
import type { GeneralizedInventoryViewSnapshot } from './GeneralizedInventoryViewSnapshot';
import type { PhysicalLayoutSnapshot } from './PhysicalLayoutSnapshot';
import type { SiteDocumentSnapshot } from './SiteDocumentSnapshot';
export type OperationalSiteViewSnapshot = {
    scopeType?: string;
    scopeId?: string;
    organizationId?: string;
    agencyId?: string;
    agencyType?: string;
    code?: string;
    name?: string;
    city?: string;
    country?: string;
    location?: string;
    active?: boolean;
    warehouse?: boolean;
    physicalLayout?: PhysicalLayoutSnapshot;
    assetPortfolio?: AssetPortfolioSnapshot;
    documents?: SiteDocumentSnapshot;
    inventory?: GeneralizedInventoryViewSnapshot;
    capabilities?: Array<string>;
};


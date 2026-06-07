/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AssetPortfolioSnapshot } from './AssetPortfolioSnapshot';
import type { GeneralizedInventoryView } from './GeneralizedInventoryView';
import type { OpeningHoursExceptionView } from './OpeningHoursExceptionView';
import type { OpeningHoursView } from './OpeningHoursView';
import type { PhysicalLayoutView } from './PhysicalLayoutView';
import type { PointOfInterestView } from './PointOfInterestView';
import type { SiteDocumentView } from './SiteDocumentView';
export type OperationalSiteView = {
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
    openingHours?: Array<OpeningHoursView>;
    upcomingExceptions?: Array<OpeningHoursExceptionView>;
    pointsOfInterest?: Array<PointOfInterestView>;
    physicalLayout?: PhysicalLayoutView;
    assetPortfolio?: AssetPortfolioSnapshot;
    documents?: SiteDocumentView;
    inventory?: GeneralizedInventoryView;
    capabilities?: Array<string>;
};


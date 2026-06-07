/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AssetPortfolioSnapshot } from './AssetPortfolioSnapshot';
import type { CampaignSummaryView } from './CampaignSummaryView';
import type { OperationalSiteProfileView } from './OperationalSiteProfileView';
import type { OperationalSiteReadinessSnapshot } from './OperationalSiteReadinessSnapshot';
import type { OperationalSiteViewSnapshot } from './OperationalSiteViewSnapshot';
export type AgencyOperationalPilotageView = {
    organizationId?: string;
    agencyId?: string;
    siteProfile?: OperationalSiteProfileView;
    siteReadiness?: OperationalSiteReadinessSnapshot;
    operationalPolicyId?: string;
    assetPortfolio?: AssetPortfolioSnapshot;
    operationalSite?: OperationalSiteViewSnapshot;
    campaignSummary?: CampaignSummaryView;
    agencyDocumentCount?: number;
};


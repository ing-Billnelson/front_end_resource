/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AdvancedAssetOverviewSnapshot } from './AdvancedAssetOverviewSnapshot';
import type { AssetPortfolioSnapshot } from './AssetPortfolioSnapshot';
import type { CampaignSummaryView } from './CampaignSummaryView';
import type { DocumentGovernanceOverviewSnapshot } from './DocumentGovernanceOverviewSnapshot';
import type { DocumentHubOverviewSnapshot } from './DocumentHubOverviewSnapshot';
import type { GeneralizedInventoryViewSnapshot } from './GeneralizedInventoryViewSnapshot';
import type { OperationalSiteSnapshotView } from './OperationalSiteSnapshotView';
export type OrganizationOperationalPilotageView = {
    organizationId?: string;
    operationalPolicyId?: string;
    assetPortfolio?: AssetPortfolioSnapshot;
    advancedAssetOverview?: AdvancedAssetOverviewSnapshot;
    generalizedInventory?: GeneralizedInventoryViewSnapshot;
    documentHubOverview?: DocumentHubOverviewSnapshot;
    documentGovernanceOverview?: DocumentGovernanceOverviewSnapshot;
    campaignSummary?: CampaignSummaryView;
    siteSnapshots?: Array<OperationalSiteSnapshotView>;
};


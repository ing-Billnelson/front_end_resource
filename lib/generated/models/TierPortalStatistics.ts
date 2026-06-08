/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AgentStats } from './AgentStats';
import type { CustomerStats } from './CustomerStats';
import type { ProspectStats } from './ProspectStats';
import type { SupplierStats } from './SupplierStats';
export type TierPortalStatistics = {
    tierId?: string;
    tierName?: string;
    role?: string;
    active?: boolean;
    hasEmail?: boolean;
    hasPhoneNumber?: boolean;
    hasAddress?: boolean;
    hasBankAccount?: boolean;
    hasAccountingAccount?: boolean;
    hasLogoUrl?: boolean;
    profileCompletenessPercent?: number;
    bankAccountCount?: number;
    memberSince?: string;
    lastUpdated?: string;
    customerStats?: CustomerStats;
    supplierStats?: SupplierStats;
    prospectStats?: ProspectStats;
    agentStats?: AgentStats;
};


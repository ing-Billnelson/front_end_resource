/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TargetView } from './TargetView';
export type AssetResourceView = {
    id?: string;
    organizationId?: string;
    agencyId?: string;
    resourceCode?: string;
    name?: string;
    category?: string;
    status?: string;
    ipAddress?: string;
    macAddress?: string;
    assignment?: TargetView;
    reservation?: TargetView;
    maintenanceCount?: number;
    openMaintenanceCount?: number;
};


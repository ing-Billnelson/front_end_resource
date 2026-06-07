/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type PhysicalSpaceResponse = {
    id?: string;
    tenantId?: string;
    organizationId?: string;
    agencyId?: string;
    parentSpaceId?: string;
    code?: string;
    name?: string;
    spaceType?: string;
    description?: string;
    levelNumber?: number;
    capacity?: number;
    active?: boolean;
    children?: Array<PhysicalSpaceResponse>;
};


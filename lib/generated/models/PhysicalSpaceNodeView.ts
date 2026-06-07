/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type PhysicalSpaceNodeView = {
    id?: string;
    parentSpaceId?: string;
    code?: string;
    name?: string;
    spaceType?: string;
    description?: string;
    levelNumber?: number;
    capacity?: number;
    active?: boolean;
    assignedResources?: number;
    reservedResources?: number;
    documentCount?: number;
    children?: Array<PhysicalSpaceNodeView>;
};


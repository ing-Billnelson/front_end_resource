/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type TiersAction = {
    id?: string;
    organizationId?: string;
    entityId?: string;
    entityType?: TiersAction.entityType;
    type?: TiersAction.type;
    title?: string;
    content?: string;
    scheduledDate?: string;
    status?: TiersAction.status;
    effect?: TiersAction.effect;
    notificationMethod?: TiersAction.notificationMethod;
    assignedUserId?: string;
    createdAt?: string;
    completedAt?: string;
};
export namespace TiersAction {
    export enum entityType {
        CUSTOMER = 'CUSTOMER',
        SUPPLIER = 'SUPPLIER',
        PROSPECT = 'PROSPECT',
        SALES_AGENT = 'SALES_AGENT',
    }
    export enum type {
        RELANCE_PAIEMENT = 'RELANCE_PAIEMENT',
        DEMANDE_DEVIS = 'DEMANDE_DEVIS',
        RDV_CLIENT = 'RDV_CLIENT',
        RECLAMATION = 'RECLAMATION',
        LIVRAISON = 'LIVRAISON',
        AUTRE = 'AUTRE',
    }
    export enum status {
        PENDING = 'PENDING',
        DONE = 'DONE',
        CANCELLED = 'CANCELLED',
    }
    export enum effect {
        IMMEDIATE = 'IMMEDIATE',
        DEFERRED = 'DEFERRED',
    }
    export enum notificationMethod {
        EMAIL = 'EMAIL',
        SMS = 'SMS',
        APP = 'APP',
    }
}


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CounterpartRequest } from './CounterpartRequest';
export type CreateOperationTemplateRequest = {
    organizationId: string;
    code: string;
    label: string;
    operationType: CreateOperationTemplateRequest.operationType;
    defaultLedgerId: string;
    mainAccountId: string;
    staticMainAccount?: boolean;
    mainAccountSense: CreateOperationTemplateRequest.mainAccountSense;
    mainAmountType: CreateOperationTemplateRequest.mainAmountType;
    customerCreditCeiling?: number;
    counterparts?: Array<CounterpartRequest>;
};
export namespace CreateOperationTemplateRequest {
    export enum operationType {
        PURCHASE = 'PURCHASE',
        SALE = 'SALE',
        SALARY = 'SALARY',
        PAYMENT = 'PAYMENT',
        MISCELLANEOUS = 'MISCELLANEOUS',
    }
    export enum mainAccountSense {
        DEBIT = 'DEBIT',
        CREDIT = 'CREDIT',
        NONE = 'NONE',
    }
    export enum mainAmountType {
        HT = 'HT',
        TTC = 'TTC',
        TVA = 'TVA',
        PAU = 'PAU',
    }
}


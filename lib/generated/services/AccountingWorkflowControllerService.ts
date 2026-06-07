/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AccountingClosingPreviewView } from '../models/AccountingClosingPreviewView';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingWorkflowControllerService {
    /**
     * @returns AccountingClosingPreviewView OK
     * @throws ApiError
     */
    public static previewClosing(): CancelablePromise<AccountingClosingPreviewView> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting-service/workflows/closing/preview',
        });
    }
}

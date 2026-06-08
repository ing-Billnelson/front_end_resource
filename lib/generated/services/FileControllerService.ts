/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseStoredFileResponse } from '../models/ApiResponseStoredFileResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class FileControllerService {
    /**
     * @returns ApiResponseStoredFileResponse OK
     * @throws ApiError
     */
    public static uploadFile({
        documentType,
        formData,
    }: {
        documentType?: string,
        formData?: {
            file: Blob;
        },
    }): CancelablePromise<ApiResponseStoredFileResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/files',
            query: {
                'documentType': documentType,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }
    /**
     * @returns binary OK
     * @throws ApiError
     */
    public static downloadFile({
        fileId,
    }: {
        fileId: string,
    }): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/files/{fileId}',
            path: {
                'fileId': fileId,
            },
        });
    }
    /**
     * @returns binary OK
     * @throws ApiError
     */
    public static reviewQuarantinedFile({
        fileId,
    }: {
        fileId: string,
    }): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/files/{fileId}/review',
            path: {
                'fileId': fileId,
            },
        });
    }
    /**
     * @returns ApiResponseStoredFileResponse OK
     * @throws ApiError
     */
    public static getMetadata({
        fileId,
    }: {
        fileId: string,
    }): CancelablePromise<ApiResponseStoredFileResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/files/{fileId}/metadata',
            path: {
                'fileId': fileId,
            },
        });
    }
    /**
     * @returns binary OK
     * @throws ApiError
     */
    public static fetchFileContentForAnalysis({
        fileId,
    }: {
        fileId: string,
    }): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/files/{fileId}/content',
            path: {
                'fileId': fileId,
            },
        });
    }
}

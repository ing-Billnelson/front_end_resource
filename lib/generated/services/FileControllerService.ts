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
        formData,
    }: {
        formData?: {
            file: Blob;
        },
    }): CancelablePromise<ApiResponseStoredFileResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/files',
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
}

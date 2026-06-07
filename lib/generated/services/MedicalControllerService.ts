/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListMedicalCertificateResponse } from '../models/ApiResponseListMedicalCertificateResponse';
import type { ApiResponseListMedicalVisitResponse } from '../models/ApiResponseListMedicalVisitResponse';
import type { ApiResponseMedicalCertificateResponse } from '../models/ApiResponseMedicalCertificateResponse';
import type { ApiResponseMedicalVisitResponse } from '../models/ApiResponseMedicalVisitResponse';
import type { CreateMedicalCertificateRequest } from '../models/CreateMedicalCertificateRequest';
import type { CreateMedicalVisitRequest } from '../models/CreateMedicalVisitRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class MedicalControllerService {
    /**
     * @returns ApiResponseMedicalVisitResponse OK
     * @throws ApiError
     */
    public static createVisit({
        requestBody,
    }: {
        requestBody: CreateMedicalVisitRequest,
    }): CancelablePromise<ApiResponseMedicalVisitResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/medical/visits',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseMedicalCertificateResponse OK
     * @throws ApiError
     */
    public static createCertificate({
        requestBody,
    }: {
        requestBody: CreateMedicalCertificateRequest,
    }): CancelablePromise<ApiResponseMedicalCertificateResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/medical/certificates',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseMedicalVisitResponse OK
     * @throws ApiError
     */
    public static getVisit({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseMedicalVisitResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/medical/visits/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseListMedicalVisitResponse OK
     * @throws ApiError
     */
    public static listVisitsByEmployee({
        employeeId,
    }: {
        employeeId: string,
    }): CancelablePromise<ApiResponseListMedicalVisitResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/medical/employees/{employeeId}/visits',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @returns ApiResponseListMedicalCertificateResponse OK
     * @throws ApiError
     */
    public static listCertificatesByEmployee({
        employeeId,
    }: {
        employeeId: string,
    }): CancelablePromise<ApiResponseListMedicalCertificateResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/medical/employees/{employeeId}/certificates',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @returns ApiResponseMedicalCertificateResponse OK
     * @throws ApiError
     */
    public static getCertificate({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseMedicalCertificateResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/medical/certificates/{id}',
            path: {
                'id': id,
            },
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseEnrollmentResponse } from '../models/ApiResponseEnrollmentResponse';
import type { ApiResponseListEnrollmentResponse } from '../models/ApiResponseListEnrollmentResponse';
import type { ApiResponseListTrainingResponse } from '../models/ApiResponseListTrainingResponse';
import type { ApiResponseTrainingResponse } from '../models/ApiResponseTrainingResponse';
import type { CompleteEnrollmentRequest } from '../models/CompleteEnrollmentRequest';
import type { EnrollRequest } from '../models/EnrollRequest';
import type { PlanTrainingRequest } from '../models/PlanTrainingRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TrainingControllerService {
    /**
     * @returns ApiResponseTrainingResponse OK
     * @throws ApiError
     */
    public static startTraining({
        trainingId,
    }: {
        trainingId: string,
    }): CancelablePromise<ApiResponseTrainingResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/{trainingId}/start',
            path: {
                'trainingId': trainingId,
            },
        });
    }
    /**
     * @returns ApiResponseTrainingResponse OK
     * @throws ApiError
     */
    public static completeTraining({
        trainingId,
    }: {
        trainingId: string,
    }): CancelablePromise<ApiResponseTrainingResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/{trainingId}/complete',
            path: {
                'trainingId': trainingId,
            },
        });
    }
    /**
     * @returns ApiResponseTrainingResponse OK
     * @throws ApiError
     */
    public static cancelTraining({
        trainingId,
    }: {
        trainingId: string,
    }): CancelablePromise<ApiResponseTrainingResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/{trainingId}/cancel',
            path: {
                'trainingId': trainingId,
            },
        });
    }
    /**
     * @returns ApiResponseEnrollmentResponse OK
     * @throws ApiError
     */
    public static completeEnrollment({
        enrollmentId,
        requestBody,
    }: {
        enrollmentId: string,
        requestBody: CompleteEnrollmentRequest,
    }): CancelablePromise<ApiResponseEnrollmentResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/enrollments/{enrollmentId}/complete',
            path: {
                'enrollmentId': enrollmentId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseEnrollmentResponse OK
     * @throws ApiError
     */
    public static cancelEnrollment({
        enrollmentId,
    }: {
        enrollmentId: string,
    }): CancelablePromise<ApiResponseEnrollmentResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/trainings/enrollments/{enrollmentId}/cancel',
            path: {
                'enrollmentId': enrollmentId,
            },
        });
    }
    /**
     * @returns ApiResponseListTrainingResponse OK
     * @throws ApiError
     */
    public static listByOrganization({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListTrainingResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/trainings',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseTrainingResponse OK
     * @throws ApiError
     */
    public static planTraining({
        requestBody,
    }: {
        requestBody: PlanTrainingRequest,
    }): CancelablePromise<ApiResponseTrainingResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/trainings',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListEnrollmentResponse OK
     * @throws ApiError
     */
    public static listEnrollmentsByTraining({
        trainingId,
    }: {
        trainingId: string,
    }): CancelablePromise<ApiResponseListEnrollmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/trainings/{trainingId}/enrollments',
            path: {
                'trainingId': trainingId,
            },
        });
    }
    /**
     * @returns ApiResponseEnrollmentResponse OK
     * @throws ApiError
     */
    public static enrollEmployee({
        trainingId,
        requestBody,
    }: {
        trainingId: string,
        requestBody: EnrollRequest,
    }): CancelablePromise<ApiResponseEnrollmentResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/trainings/{trainingId}/enrollments',
            path: {
                'trainingId': trainingId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseTrainingResponse OK
     * @throws ApiError
     */
    public static getTraining({
        trainingId,
    }: {
        trainingId: string,
    }): CancelablePromise<ApiResponseTrainingResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/trainings/{trainingId}',
            path: {
                'trainingId': trainingId,
            },
        });
    }
    /**
     * @returns ApiResponseListEnrollmentResponse OK
     * @throws ApiError
     */
    public static listEnrollmentsByEmployee({
        employeeId,
    }: {
        employeeId: string,
    }): CancelablePromise<ApiResponseListEnrollmentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/trainings/enrollments/employee/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseApplicationResponse } from '../models/ApiResponseApplicationResponse';
import type { ApiResponseInterviewResponse } from '../models/ApiResponseInterviewResponse';
import type { ApiResponseJobOfferResponse } from '../models/ApiResponseJobOfferResponse';
import type { ApiResponseListApplicationResponse } from '../models/ApiResponseListApplicationResponse';
import type { ApiResponseListInterviewResponse } from '../models/ApiResponseListInterviewResponse';
import type { ApiResponseListJobOfferResponse } from '../models/ApiResponseListJobOfferResponse';
import type { ApiResponseListOnboardingTaskResponse } from '../models/ApiResponseListOnboardingTaskResponse';
import type { ApiResponseOnboardingTaskResponse } from '../models/ApiResponseOnboardingTaskResponse';
import type { CompleteInterviewRequest } from '../models/CompleteInterviewRequest';
import type { CreateApplicationRequest } from '../models/CreateApplicationRequest';
import type { CreateJobOfferRequest } from '../models/CreateJobOfferRequest';
import type { CreateOnboardingTaskRequest } from '../models/CreateOnboardingTaskRequest';
import type { ScheduleInterviewRequest } from '../models/ScheduleInterviewRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RecruitmentControllerService {
    /**
     * @returns ApiResponseOnboardingTaskResponse OK
     * @throws ApiError
     */
    public static startOnboardingTask({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseOnboardingTaskResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/onboarding-tasks/{id}/start',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseOnboardingTaskResponse OK
     * @throws ApiError
     */
    public static completeOnboardingTask({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseOnboardingTaskResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/onboarding-tasks/{id}/complete',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseJobOfferResponse OK
     * @throws ApiError
     */
    public static publishJobOffer({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseJobOfferResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/job-offers/{id}/publish',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseJobOfferResponse OK
     * @throws ApiError
     */
    public static closeJobOffer({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseJobOfferResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/job-offers/{id}/close',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseInterviewResponse OK
     * @throws ApiError
     */
    public static completeInterview({
        id,
        requestBody,
    }: {
        id: string,
        requestBody: CompleteInterviewRequest,
    }): CancelablePromise<ApiResponseInterviewResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/interviews/{id}/complete',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static shortlistApplication({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/applications/{id}/shortlist',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static rejectApplication({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/applications/{id}/reject',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static offerApplication({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/applications/{id}/offer',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static interviewApplication({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/applications/{id}/interview',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static hireApplication({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/hrm/applications/{id}/hire',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseOnboardingTaskResponse OK
     * @throws ApiError
     */
    public static createOnboardingTask({
        requestBody,
    }: {
        requestBody: CreateOnboardingTaskRequest,
    }): CancelablePromise<ApiResponseOnboardingTaskResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/onboarding-tasks',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListJobOfferResponse OK
     * @throws ApiError
     */
    public static listJobOffers({
        organizationId,
    }: {
        organizationId: string,
    }): CancelablePromise<ApiResponseListJobOfferResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/job-offers',
            query: {
                'organizationId': organizationId,
            },
        });
    }
    /**
     * @returns ApiResponseJobOfferResponse OK
     * @throws ApiError
     */
    public static createJobOffer({
        requestBody,
    }: {
        requestBody: CreateJobOfferRequest,
    }): CancelablePromise<ApiResponseJobOfferResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/job-offers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseInterviewResponse OK
     * @throws ApiError
     */
    public static scheduleInterview({
        requestBody,
    }: {
        requestBody: ScheduleInterviewRequest,
    }): CancelablePromise<ApiResponseInterviewResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/interviews',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static createApplication({
        requestBody,
    }: {
        requestBody: CreateApplicationRequest,
    }): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/hrm/applications',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns ApiResponseListOnboardingTaskResponse OK
     * @throws ApiError
     */
    public static listOnboardingTasks({
        employeeId,
    }: {
        employeeId: string,
    }): CancelablePromise<ApiResponseListOnboardingTaskResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/onboarding-tasks/employee/{employeeId}',
            path: {
                'employeeId': employeeId,
            },
        });
    }
    /**
     * @returns ApiResponseListApplicationResponse OK
     * @throws ApiError
     */
    public static listApplications({
        jobOfferId,
    }: {
        jobOfferId: string,
    }): CancelablePromise<ApiResponseListApplicationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/job-offers/{jobOfferId}/applications',
            path: {
                'jobOfferId': jobOfferId,
            },
        });
    }
    /**
     * @returns ApiResponseJobOfferResponse OK
     * @throws ApiError
     */
    public static getJobOffer({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseJobOfferResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/job-offers/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseApplicationResponse OK
     * @throws ApiError
     */
    public static getApplication({
        id,
    }: {
        id: string,
    }): CancelablePromise<ApiResponseApplicationResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/applications/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @returns ApiResponseListInterviewResponse OK
     * @throws ApiError
     */
    public static listInterviews({
        applicationId,
    }: {
        applicationId: string,
    }): CancelablePromise<ApiResponseListInterviewResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/hrm/applications/{applicationId}/interviews',
            path: {
                'applicationId': applicationId,
            },
        });
    }
}

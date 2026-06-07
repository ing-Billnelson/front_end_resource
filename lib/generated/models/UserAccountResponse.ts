/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UserOrganizationAccessResponse } from './UserOrganizationAccessResponse';
export type UserAccountResponse = {
    id?: string;
    tenantId?: string;
    actorId?: string;
    username?: string;
    email?: string;
    phoneNumber?: string;
    authProvider?: string;
    externalSubject?: string;
    status?: string;
    plan?: string;
    onboardingStatus?: string;
    onboardingStep?: number;
    accountType?: string;
    businessType?: string;
    onboardingPayload?: string;
    emailVerified?: boolean;
    emailVerifiedAt?: string;
    phoneVerified?: boolean;
    phoneVerifiedAt?: string;
    mfaEnabled?: boolean;
    mfaChannel?: string;
    organizations?: Array<UserOrganizationAccessResponse>;
};


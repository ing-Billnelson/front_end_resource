/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type PublicSignUpRequest = {
    tenantId?: string;
    signUpSelectionToken?: string;
    contextId?: string;
    firstName: string;
    lastName: string;
    username?: string;
    email: string;
    phoneNumber?: string;
    password?: string;
    socialProvider?: string;
    externalSubject?: string;
    captchaVerificationToken?: string;
    accountType?: string;
    businessType?: string;
    onboardingData?: Record<string, any>;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PasswordResetContextResponse } from './PasswordResetContextResponse';
export type ForgotPasswordResponse = {
    principal?: string;
    matchingAccountCount?: number;
    selectionToken?: string;
    selectionTokenExpiresInSeconds?: number;
    contexts?: Array<PasswordResetContextResponse>;
};


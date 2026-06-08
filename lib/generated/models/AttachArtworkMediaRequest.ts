/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AttachArtworkMediaRequest = {
    fileId: string;
    kind: AttachArtworkMediaRequest.kind;
    position?: number;
};
export namespace AttachArtworkMediaRequest {
    export enum kind {
        MAIN = 'MAIN',
        GALLERY = 'GALLERY',
        DETAIL = 'DETAIL',
        PREVIEW = 'PREVIEW',
    }
}


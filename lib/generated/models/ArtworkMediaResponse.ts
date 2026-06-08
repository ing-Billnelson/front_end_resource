/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ArtworkMediaResponse = {
    id?: string;
    artworkId?: string;
    fileId?: string;
    kind?: ArtworkMediaResponse.kind;
    position?: number;
    createdAt?: string;
};
export namespace ArtworkMediaResponse {
    export enum kind {
        MAIN = 'MAIN',
        GALLERY = 'GALLERY',
        DETAIL = 'DETAIL',
        PREVIEW = 'PREVIEW',
    }
}


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ArtworkResponse = {
    id?: string;
    organizationId?: string;
    artistProfileId?: string;
    title?: string;
    description?: string;
    technique?: ArtworkResponse.technique;
    style?: ArtworkResponse.style;
    dimensions?: string;
    tags?: Array<string>;
    status?: ArtworkResponse.status;
    publishedAt?: string;
    createdAt?: string;
    updatedAt?: string;
};
export namespace ArtworkResponse {
    export enum technique {
        OIL = 'OIL',
        ACRYLIC = 'ACRYLIC',
        WATERCOLOR = 'WATERCOLOR',
        DIGITAL = 'DIGITAL',
        INK = 'INK',
        CHARCOAL = 'CHARCOAL',
        MIXED_MEDIA = 'MIXED_MEDIA',
    }
    export enum style {
        ABSTRACT = 'ABSTRACT',
        REALISM = 'REALISM',
        IMPRESSIONISM = 'IMPRESSIONISM',
        POP_ART = 'POP_ART',
        CONTEMPORARY = 'CONTEMPORARY',
        SURREALISM = 'SURREALISM',
        MIXED = 'MIXED',
    }
    export enum status {
        DRAFT = 'DRAFT',
        PUBLISHED = 'PUBLISHED',
        ON_SALE = 'ON_SALE',
        SOLD = 'SOLD',
        ARCHIVED = 'ARCHIVED',
    }
}


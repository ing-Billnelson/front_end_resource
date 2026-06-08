/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateArtworkRequest = {
    organizationId: string;
    artistProfileId: string;
    title: string;
    description?: string;
    technique: CreateArtworkRequest.technique;
    style: CreateArtworkRequest.style;
    dimensions?: string;
    tags?: Array<string>;
};
export namespace CreateArtworkRequest {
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
}


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { StoredFile } from './StoredFile';
export type TierDocument = {
    id?: string;
    tierId?: string;
    documentType?: TierDocument.documentType;
    label?: string;
    storedFileId?: string;
    file?: StoredFile;
    uploadedBy?: string;
    uploadedAt?: string;
};
export namespace TierDocument {
    export enum documentType {
        REGISTRE_COMMERCE = 'REGISTRE_COMMERCE',
        STATUTS = 'STATUTS',
        CARTE_CONTRIBUABLE = 'CARTE_CONTRIBUABLE',
        POUVOIR_SIGNATAIRE = 'POUVOIR_SIGNATAIRE',
        CONTRAT = 'CONTRAT',
        BILAN_FINANCIER = 'BILAN_FINANCIER',
        IDENTIFICATION = 'IDENTIFICATION',
        AUTRE = 'AUTRE',
    }
}


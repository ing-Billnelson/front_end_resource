/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Données pour créer une agence
 */
export type CreateAgencyRequest = {
    /**
     * Exemples : 'Siège Social Akwa', 'Entrepôt Bonabéri', 'Agence de Bafoussam', 'Point de Vente Mvan'
     */
    name: string;
    /**
     * HQ (siège social) | WAREHOUSE (entrepôt) | POS (point de vente) | OFFICE (bureau)
     */
    type?: CreateAgencyRequest.type;
    address?: string;
    /**
     * Villes principales : Douala, Yaoundé, Bafoussam, Garoua, Maroua, Bamenda, Bertoua, Ebolowa, Ngaoundéré, Kribi
     */
    city?: string;
    country?: string;
    /**
     * Fuseau horaire IANA — tout le Cameroun : Africa/Douala (UTC+1)
     */
    timezone?: string;
    phone?: string;
    email?: string;
    description?: string;
    /**
     * Latitude décimale (WGS84)
     */
    latitude?: number;
    /**
     * Longitude décimale (WGS84)
     */
    longitude?: number;
    headquarter?: boolean;
};
export namespace CreateAgencyRequest {
    /**
     * HQ (siège social) | WAREHOUSE (entrepôt) | POS (point de vente) | OFFICE (bureau)
     */
    export enum type {
        HQ = 'HQ',
        WAREHOUSE = 'WAREHOUSE',
        POS = 'POS',
        OFFICE = 'OFFICE',
    }
}


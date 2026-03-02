/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Données pour créer ou mettre à jour une agence
 */
export type AgencyRequest = {
    /**
     * Exemples: 'Siège Social Akwa', 'Entrepôt Bonabéri', 'Agence de Bafoussam', 'Point de Vente Mvan'
     */
    name?: string;
    /**
     * Types disponibles: HQ (Siège social), WAREHOUSE (Entrepôt), POS (Point de vente), OFFICE (Bureau)
     */
    type?: string;
    /**
     * Exemples d'adresses: 'Avenue Ahmadou Ahidjo, Yaoundé', 'Rue du Commerce, Akwa, Douala', 'Carrefour Total, Bafoussam'
     */
    address?: string;
    /**
     * Villes: Douala, Yaoundé, Bafoussam, Garoua, Maroua, Bamenda, Bertoua, Ebolowa, Ngaoundéré, Kribi
     */
    city?: string;
    /**
     * Fuseau horaire IANA. Tout le Cameroun est sur Africa/Douala (UTC+1)
     */
    timezone?: string;
    headquarter?: boolean;
};


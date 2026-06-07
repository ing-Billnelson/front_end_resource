/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseBalanceDesComptesDto } from '../models/ApiResponseBalanceDesComptesDto';
import type { ApiResponseBilanDto } from '../models/ApiResponseBilanDto';
import type { ApiResponseCashFlowDto } from '../models/ApiResponseCashFlowDto';
import type { ApiResponseCompteResultatDto } from '../models/ApiResponseCompteResultatDto';
import type { ApiResponseExecutiveSummaryDto } from '../models/ApiResponseExecutiveSummaryDto';
import type { ApiResponseListGrandLivreDto } from '../models/ApiResponseListGrandLivreDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AccountingLegacyRapportControllerService {
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static resumeExecutifPdf({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/resume-executif/export/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static resumeExecutifPdf1({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/resume-executif/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static grandLivrePdf({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/grand-livre/export/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static grandLivrePdf1({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/grand-livre/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static fluxTresoreriePdf({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/flux-tresorerie/export/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static fluxTresoreriePdf1({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/flux-tresorerie/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static compteResultatPdf({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/compte-resultat/export/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static compteResultatPdf1({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/compte-resultat/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static bilanPdf({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/bilan/export/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static bilanPdf1({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/bilan/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static balancePdf({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/balance/export/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static balancePdf1({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/balance/pdf',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns ApiResponseExecutiveSummaryDto OK
     * @throws ApiError
     */
    public static resumeExecutif({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<ApiResponseExecutiveSummaryDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/resume-executif',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns ApiResponseListGrandLivreDto OK
     * @throws ApiError
     */
    public static grandLivre({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<ApiResponseListGrandLivreDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/grand-livre',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns ApiResponseCashFlowDto OK
     * @throws ApiError
     */
    public static fluxTresorerie({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<ApiResponseCashFlowDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/flux-tresorerie',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns ApiResponseCompteResultatDto OK
     * @throws ApiError
     */
    public static compteResultat({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<ApiResponseCompteResultatDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/compte-resultat',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns ApiResponseBilanDto OK
     * @throws ApiError
     */
    public static bilan({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<ApiResponseBilanDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/bilan',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
    /**
     * @returns ApiResponseBalanceDesComptesDto OK
     * @throws ApiError
     */
    public static balance({
        dateDebut,
        dateFin,
    }: {
        dateDebut: string,
        dateFin: string,
    }): CancelablePromise<ApiResponseBalanceDesComptesDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/accounting/rapport/balance',
            query: {
                'date_debut': dateDebut,
                'date_fin': dateFin,
            },
        });
    }
}

/**
 * Prospect facade — adapter over `prospect-controller` (`/api/prospects`).
 * Keeps the legacy method names/signatures used by the Tiers store & components.
 */
import { ProspectControllerService } from "@/lib/generated";
import { unwrap } from "@/lib/api";

const pick = <T>(p: PromiseLike<any>): Promise<T> => Promise.resolve(p).then((r) => unwrap<T>(r));
const voidify = (p: PromiseLike<any>): Promise<void> => Promise.resolve(p).then(() => undefined);

export class ProspectManagementService {
    static getAllProspects(xTenantId: string, _page = 0, _size = 500): Promise<any[]> {
        return pick<any[]>(ProspectControllerService.listByOrganization4({ organizationId: xTenantId }));
    }
    static createProspect(xTenantId: string, requestBody: any): Promise<any> {
        return pick(ProspectControllerService.create14({ requestBody: { organizationId: xTenantId, ...requestBody } as any }));
    }
    static getProspect(id: string): Promise<any> {
        return pick(ProspectControllerService.getById3({ thirdPartyId: id }));
    }
    static updateProspect(id: string, requestBody?: any): Promise<any> {
        return pick(ProspectControllerService.update13({ thirdPartyId: id, requestBody: (requestBody ?? {}) as any }));
    }
    static deleteProspect(id: string): Promise<void> {
        return voidify(ProspectControllerService.delete11({ thirdPartyId: id }));
    }
    static activateProspect(id: string): Promise<any> {
        return pick(ProspectControllerService.activate2({ thirdPartyId: id }));
    }
    static deactivateProspect(id: string): Promise<any> {
        return pick(ProspectControllerService.deactivate2({ thirdPartyId: id }));
    }
    static defineAccountingAccount2(id: string, requestBody?: string): Promise<any> {
        return pick(ProspectControllerService.defineAccountingAccount2({ thirdPartyId: id, requestBody: requestBody ?? "" }));
    }
    static convertProspectToCustomer(id: string): Promise<any> {
        return pick(ProspectControllerService.convertToCustomer({ thirdPartyId: id }));
    }
    static getProspectStatistics(xTenantId: string): Promise<any> {
        return pick(ProspectControllerService.statistics2({ organizationId: xTenantId }));
    }
    static getProspectConversionCount(xTenantId: string): Promise<any> {
        return pick(ProspectControllerService.conversionCount({ organizationId: xTenantId }));
    }
    static getBankAccounts3(id: string): Promise<any[]> {
        return pick<any[]>(ProspectControllerService.listBankAccounts3({ thirdPartyId: id }));
    }
    static addBankAccount3(id: string, data: any): Promise<any> {
        return pick(ProspectControllerService.addBankAccount2({ thirdPartyId: id, requestBody: data }));
    }
    static deleteBankAccount3(id: string, bankAccountId: string): Promise<void> {
        return voidify(ProspectControllerService.deleteBankAccount2({ thirdPartyId: id, bankAccountId }));
    }
    static setPrimaryBankAccount3(id: string, bankAccountId: string): Promise<void> {
        return voidify(ProspectControllerService.setPrimaryBankAccount2({ thirdPartyId: id, bankAccountId }));
    }
    static resendCredentials(_id: string): Promise<void> {
        return Promise.reject(new Error("Renvoi des identifiants portail non disponible sur ce backend."));
    }
}

/**
 * Supplier facade — adapter over the new backend `supplier-controller` (`/api/suppliers`).
 * Keeps the legacy method names/signatures used by the Tiers store & components.
 * See CustomerManagementService for notes on the create contract change.
 */
import { SupplierControllerService } from "@/lib/generated";
import { unwrap } from "@/lib/api";

const pick = <T>(p: PromiseLike<any>): Promise<T> => Promise.resolve(p).then((r) => unwrap<T>(r));
const voidify = (p: PromiseLike<any>): Promise<void> => Promise.resolve(p).then(() => undefined);

export class SupplierManagementService {
    static getAllSuppliers(xTenantId: string, _page = 0, _size = 500): Promise<any[]> {
        return pick<any[]>(SupplierControllerService.listByOrganization2({ organizationId: xTenantId }));
    }
    static createSupplier(xTenantId: string, requestBody: any): Promise<any> {
        return pick(SupplierControllerService.create12({ requestBody: { organizationId: xTenantId, ...requestBody } as any }));
    }
    static getSupplier(id: string): Promise<any> {
        return pick(SupplierControllerService.getById1({ thirdPartyId: id }));
    }
    static updateSupplier(id: string, requestBody?: any): Promise<any> {
        return pick(SupplierControllerService.update11({ thirdPartyId: id, requestBody: (requestBody ?? {}) as any }));
    }
    static deleteSupplier(id: string): Promise<void> {
        return voidify(SupplierControllerService.delete9({ thirdPartyId: id }));
    }
    static activateSupplier(id: string): Promise<any> {
        return pick(SupplierControllerService.activate({ thirdPartyId: id }));
    }
    static deactivateSupplier(id: string): Promise<any> {
        return pick(SupplierControllerService.deactivate({ thirdPartyId: id }));
    }
    static defineAccountingAccount(id: string, requestBody?: string): Promise<any> {
        return pick(SupplierControllerService.defineAccountingAccount({ thirdPartyId: id, requestBody: requestBody ?? "" }));
    }
    static getSupplierStatistics(xTenantId: string): Promise<any> {
        return pick(SupplierControllerService.statistics({ organizationId: xTenantId }));
    }
    static getBankAccounts(id: string): Promise<any[]> {
        return pick<any[]>(SupplierControllerService.listBankAccounts1({ thirdPartyId: id }));
    }
    static addBankAccount(id: string, data: any): Promise<any> {
        return pick(SupplierControllerService.addBankAccount({ thirdPartyId: id, requestBody: data }));
    }
    static deleteBankAccount(id: string, bankAccountId: string): Promise<void> {
        return voidify(SupplierControllerService.deleteBankAccount({ thirdPartyId: id, bankAccountId }));
    }
    static setPrimaryBankAccount(id: string, bankAccountId: string): Promise<void> {
        return voidify(SupplierControllerService.setPrimaryBankAccount({ thirdPartyId: id, bankAccountId }));
    }
    static resendCredentials(_id: string): Promise<void> {
        return Promise.reject(new Error("Renvoi des identifiants portail non disponible sur ce backend."));
    }
}

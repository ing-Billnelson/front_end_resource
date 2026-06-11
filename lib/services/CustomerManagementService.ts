/**
 * Customer (client) facade.
 *
 * Adapter over the new backend `customer-controller` (`/api/customers`). Keeps the legacy
 * method names/signatures consumed by the Tiers store & components, delegating to the
 * generated client and unwrapping the `ApiResponse` envelope.
 *
 * NOTE: the new create contract (`CreateCommercialThirdPartyRequest`) requires
 * `partyType` + `partyId` + `code` (a third party is now linked to an existing
 * actor/organization). `createCustomer` forwards the form payload best-effort; the
 * creation form should be updated to provide those fields for full correctness.
 */
import { CustomerControllerService } from "@/lib/generated";
import { unwrap } from "@/lib/api";

const pick = <T>(p: PromiseLike<any>): Promise<T> => Promise.resolve(p).then((r) => unwrap<T>(r));
const voidify = (p: PromiseLike<any>): Promise<void> => Promise.resolve(p).then(() => undefined);

export class CustomerManagementService {
    static getAllCustomers(xTenantId: string, _page = 0, _size = 500): Promise<any[]> {
        return pick<any[]>(CustomerControllerService.listByOrganization5({ organizationId: xTenantId }));
    }
    static createCustomer(xTenantId: string, requestBody: any): Promise<any> {
        return pick(CustomerControllerService.create21({ requestBody: { organizationId: xTenantId, ...requestBody } as any }));
    }
    static getCustomer(id: string): Promise<any> {
        return pick(CustomerControllerService.getById4({ thirdPartyId: id }));
    }
    static updateCustomer(id: string, requestBody?: any): Promise<any> {
        return pick(CustomerControllerService.update14({ thirdPartyId: id, requestBody: (requestBody ?? {}) as any }));
    }
    static deleteCustomer(id: string): Promise<void> {
        return voidify(CustomerControllerService.delete12({ thirdPartyId: id }));
    }
    static activateCustomer(id: string): Promise<any> {
        return pick(CustomerControllerService.activate3({ thirdPartyId: id }));
    }
    static deactivateCustomer(id: string): Promise<any> {
        return pick(CustomerControllerService.deactivate3({ thirdPartyId: id }));
    }
    static defineAccountingAccount3(id: string, requestBody?: string): Promise<any> {
        return pick(CustomerControllerService.defineAccountingAccount3({ thirdPartyId: id, requestBody: requestBody ?? "" }));
    }
    static getCustomerStatistics(xTenantId: string): Promise<any> {
        return pick(CustomerControllerService.statistics3({ organizationId: xTenantId }));
    }
    static getBankAccounts2(id: string): Promise<any[]> {
        return pick<any[]>(CustomerControllerService.listBankAccounts4({ thirdPartyId: id }));
    }
    static addBankAccount2(id: string, data: any): Promise<any> {
        return pick(CustomerControllerService.addBankAccount3({ thirdPartyId: id, requestBody: data }));
    }
    static deleteBankAccount2(id: string, bankAccountId: string): Promise<void> {
        return voidify(CustomerControllerService.deleteBankAccount3({ thirdPartyId: id, bankAccountId }));
    }
    static setPrimaryBankAccount2(id: string, bankAccountId: string): Promise<void> {
        return voidify(CustomerControllerService.setPrimaryBankAccount3({ thirdPartyId: id, bankAccountId }));
    }
    static resendCredentials(_id: string): Promise<void> {
        return Promise.reject(new Error("Renvoi des identifiants portail non disponible sur ce backend."));
    }
    static linkEmployee(customerId: string, memberId: string, organizationId: string): Promise<any> {
        return pick(
            CustomerControllerService.linkEmployee({ id: customerId, memberId, organizationId }),
        );
    }
}

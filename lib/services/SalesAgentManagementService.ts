/**
 * Sales agent (commercial) facade — adapter over `sales-agent-controller` (`/api/sales-agents`).
 * Keeps the legacy method names/signatures used by the Tiers store & components.
 */
import { SalesAgentControllerService } from "@/lib/generated";
import { unwrap } from "@/lib/api";

const pick = <T>(p: PromiseLike<any>): Promise<T> => Promise.resolve(p).then((r) => unwrap<T>(r));
const voidify = (p: PromiseLike<any>): Promise<void> => Promise.resolve(p).then(() => undefined);

export class SalesAgentManagementService {
    static getAllAgents(xTenantId: string, _page = 0, _size = 500): Promise<any[]> {
        return pick<any[]>(SalesAgentControllerService.listByOrganization3({ organizationId: xTenantId }));
    }
    static createAgent(xTenantId: string, requestBody: any): Promise<any> {
        return pick(SalesAgentControllerService.create13({ requestBody: { organizationId: xTenantId, ...requestBody } as any }));
    }
    static getAgent(id: string): Promise<any> {
        return pick(SalesAgentControllerService.getById2({ thirdPartyId: id }));
    }
    static updateAgent(id: string, requestBody?: any): Promise<any> {
        return pick(SalesAgentControllerService.update12({ thirdPartyId: id, requestBody: (requestBody ?? {}) as any }));
    }
    static deleteSalesAgent(id: string): Promise<void> {
        return voidify(SalesAgentControllerService.delete10({ thirdPartyId: id }));
    }
    static activateAgent(id: string): Promise<any> {
        return pick(SalesAgentControllerService.activate1({ thirdPartyId: id }));
    }
    static deactivateAgent(id: string): Promise<any> {
        return pick(SalesAgentControllerService.deactivate1({ thirdPartyId: id }));
    }
    static defineAccountingAccount1(id: string, requestBody?: string): Promise<any> {
        return pick(SalesAgentControllerService.defineAccountingAccount1({ thirdPartyId: id, requestBody: requestBody ?? "" }));
    }
    static getAgentStatistics(xTenantId: string): Promise<any> {
        return pick(SalesAgentControllerService.statistics1({ organizationId: xTenantId }));
    }
    static getBankAccounts1(id: string): Promise<any[]> {
        return pick<any[]>(SalesAgentControllerService.listBankAccounts2({ thirdPartyId: id }));
    }
    static addBankAccount1(id: string, data: any): Promise<any> {
        return pick(SalesAgentControllerService.addBankAccount1({ thirdPartyId: id, requestBody: data }));
    }
    static deleteBankAccount1(id: string, bankAccountId: string): Promise<void> {
        return voidify(SalesAgentControllerService.deleteBankAccount1({ thirdPartyId: id, bankAccountId }));
    }
    static setPrimaryBankAccount1(id: string, bankAccountId: string): Promise<void> {
        return voidify(SalesAgentControllerService.setPrimaryBankAccount1({ thirdPartyId: id, bankAccountId }));
    }
    static resendCredentials(_id: string): Promise<void> {
        return Promise.reject(new Error("Renvoi des identifiants portail non disponible sur ce backend."));
    }
}

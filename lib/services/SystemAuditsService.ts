/**
 * System audits facade — adapter over the new `administration-controller`
 * audit endpoint (`/api/administration/audit`).
 *
 * The new endpoint only supports a `limit` (no action/user/date filters, no per-user feed),
 * so the legacy filters degrade to a simple size limit and "my activity" returns the same
 * organization feed best-effort.
 */
import { AdministrationControllerService } from "@/lib/generated";
import { unwrap } from "@/lib/api-envelope";

export type AuditFilters = {
    action?: string;
    userId?: string;
    from?: string;
    to?: string;
    page?: number;
    size?: number;
};

const pick = <T>(p: PromiseLike<any>): Promise<T> => Promise.resolve(p).then((r) => unwrap<T>(r));

export class SystemAuditsService {
    static getOrganizationActivity(filters: AuditFilters = {}): Promise<any[]> {
        return pick<any[]>(AdministrationControllerService.listAudit({ limit: filters.size ?? 100 }));
    }
    static getMyActivity(limit = 100): Promise<any[]> {
        return pick<any[]>(AdministrationControllerService.listAudit({ limit }));
    }
}

/**
 * Users facade — adapter over the generated `user-controller` (`/api/users`).
 * Routes through the generated client so requests carry the /api prefix AND the
 * client-application credentials (X-Client-Id/X-Api-Key) required by the backend.
 */
import { UserControllerService } from "@/lib/generated";
import { unwrap } from "@/lib/api-envelope";

const pick = <T>(p: PromiseLike<any>): Promise<T> => Promise.resolve(p).then((r) => unwrap<T>(r));

export class UsersService {
    static getMe(): Promise<any> {
        return pick(UserControllerService.getMe());
    }
    static updateMyPlan(requestBody: any): Promise<any> {
        return pick(UserControllerService.updateMyPlan({ requestBody }));
    }
    static updateOnboarding(requestBody: any): Promise<any> {
        return pick(UserControllerService.updateOnboarding({ requestBody }));
    }
    static updateIdentityOnboarding(requestBody: any): Promise<any> {
        return pick(UserControllerService.updateIdentityOnboarding({ requestBody }));
    }
}

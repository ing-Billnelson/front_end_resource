/**
 * Business actor (legal profile) facade — adapter over `actor-controller` (`/api/actors`).
 * Keeps the legacy method names used by the business-actor settings page.
 */
import { ActorControllerService } from "@/lib/generated";
import { unwrap } from "@/lib/api-envelope";

const pick = <T>(p: PromiseLike<any>): Promise<T> => Promise.resolve(p).then((r) => unwrap<T>(r));

export class BusinessActorsService {
    static getMyProfile1(): Promise<any> {
        return pick(ActorControllerService.getMyBusinessActorProfile());
    }
    static updateMyProfile(requestBody: any): Promise<any> {
        return pick(ActorControllerService.updateMyBusinessActorProfile({ requestBody }));
    }
    static onboard(requestBody: any): Promise<any> {
        return pick(ActorControllerService.onboardBusinessActor({ requestBody }));
    }
}

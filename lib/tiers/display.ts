import type { Tier } from "@/types/tiers"
import { getVisualUri } from "@/lib/display/image-url"

/** Logo/avatar URL for display (backend may send logoUri or auto-generated ui-avatars URL). */
export function getTierLogoUrl(tier: Pick<Tier, "logoUrl" | "logoUri" | "name">): string | undefined {
    return getVisualUri(tier)
}

export function getOrgLogoUrl(org: { logoUri?: string | null; name?: string | null }): string | undefined {
    return getVisualUri(org)
}

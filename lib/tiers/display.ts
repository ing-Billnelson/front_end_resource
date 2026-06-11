import type { Tier } from "@/types/tiers"

/** Logo/avatar URL for display (backend may send logoUri or auto-generated ui-avatars URL). */
export function getTierLogoUrl(tier: Pick<Tier, "logoUrl" | "logoUri" | "name">): string | undefined {
    return tier.logoUrl ?? tier.logoUri
}

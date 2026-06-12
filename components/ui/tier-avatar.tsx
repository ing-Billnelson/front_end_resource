"use client"

import { AuthedImage } from "@/components/ui/authed-image"
import { getTierLogoUrl } from "@/lib/tiers/display"
import type { Tier } from "@/types/tiers"
import { cn } from "@/lib/utils"

interface TierAvatarProps {
    tier: Pick<Tier, "logoUrl" | "logoUri" | "name" | "type">
    className?: string
    fallbackClassName?: string
    size?: "sm" | "md" | "lg"
}

const sizeMap = {
    sm: "h-8 w-8 text-xs",
    md: "h-9 w-9 text-sm",
    lg: "h-16 w-16 text-xl",
}

const typeColors: Record<Tier["type"], string> = {
    client: "bg-blue-100 text-blue-800",
    fournisseur: "bg-purple-100 text-purple-800",
    commercial: "bg-green-100 text-green-800",
    prospect: "bg-orange-100 text-orange-800",
}

export function TierAvatar({ tier, className, fallbackClassName, size = "md" }: TierAvatarProps) {
    const logoUrl = getTierLogoUrl(tier)
    const initial = tier.name?.charAt(0)?.toUpperCase() || "?"

    return (
        <div className={cn("relative shrink-0 overflow-hidden rounded-full", sizeMap[size], className)}>
            <AuthedImage
                src={logoUrl}
                alt={tier.name}
                className="rounded-full"
                fallback={
                    <div
                        className={cn(
                            "flex h-full w-full items-center justify-center rounded-full font-semibold",
                            typeColors[tier.type],
                            fallbackClassName,
                        )}
                    >
                        {initial}
                    </div>
                }
            />
        </div>
    )
}

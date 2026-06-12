"use client"

import { AuthedImage } from "@/components/ui/authed-image"
import { getOrgLogoUrl } from "@/lib/tiers/display"
import { cn } from "@/lib/utils"

interface OrgLogoProps {
    org: { logoUri?: string | null; name?: string | null }
    className?: string
    fallbackClassName?: string
    initialsClassName?: string
}

export function OrgLogo({ org, className, fallbackClassName, initialsClassName }: OrgLogoProps) {
    const logoUrl = getOrgLogoUrl(org)
    const initials =
        org.name
            ?.split(" ")
            .map((w) => w[0])
            .join("")
            .toUpperCase()
            .slice(0, 2) || "?"

    return (
        <div className={cn("relative shrink-0 overflow-hidden", className)}>
            <AuthedImage
                src={logoUrl}
                alt={org.name ?? "Organisation"}
                className="h-full w-full object-contain"
                fallback={
                    <div
                        className={cn(
                            "flex h-full w-full items-center justify-center bg-[#1a73e8]",
                            fallbackClassName,
                        )}
                    >
                        <span className={cn("text-white text-xs font-bold", initialsClassName)}>{initials}</span>
                    </div>
                }
            />
        </div>
    )
}

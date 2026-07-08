"use client"

import { Building2 } from "lucide-react"
import { AuthedImage } from "@/components/ui/authed-image"
import { cn } from "@/lib/utils"

interface ProfileCoverHeaderProps {
    /** Organisation logo used as Facebook-style cover. */
    coverSrc?: string | null
    coverName?: string
    /** User / tier photo displayed as a round overlapping avatar. */
    avatarSrc?: string | null
    displayName: string
    subtitle?: string | null
    email?: string | null
    badge?: React.ReactNode
    actions?: React.ReactNode
    avatarOverlay?: React.ReactNode
    className?: string
    coverClassName?: string
    avatarSize?: number
}

/**
 * Shared Facebook-like profile header:
 * organisation logo as cover + round user photo overlapping the banner.
 */
export function ProfileCoverHeader({
    coverSrc,
    coverName = "Organisation",
    avatarSrc,
    displayName,
    subtitle,
    email,
    badge,
    actions,
    avatarOverlay,
    className,
    coverClassName,
    avatarSize = 112,
}: ProfileCoverHeaderProps) {
    const initials = displayName
        .trim()
        .split(/\s+/)
        .map((w) => w[0] || "")
        .slice(0, 2)
        .join("")
        .toUpperCase() || "?"

    return (
        <div className={cn("bg-white border border-[#dadce0] rounded-xl overflow-hidden shadow-sm", className)}>
            <div
                className={cn(
                    "relative w-full h-40 sm:h-48 overflow-hidden bg-gradient-to-r from-[#0B1F3A] via-[#1a73e8] to-[#F27121]",
                    coverClassName,
                )}
            >
                <AuthedImage
                    src={coverSrc}
                    alt={coverName}
                    className="absolute inset-0 h-full w-full object-cover"
                    fallback={
                        <div className="absolute inset-0 flex items-center justify-center opacity-25">
                            <Building2 className="h-16 w-16 text-white" />
                        </div>
                    }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
            </div>

            <div className="px-5 sm:px-6 pb-6 pt-2">
                <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-x-6 sm:gap-y-3 -mt-12 sm:-mt-14 mb-2">
                    <div className="relative self-start shrink-0">
                        <div
                            className="rounded-full overflow-hidden ring-4 ring-white shadow-xl bg-white flex items-center justify-center"
                            style={{ width: avatarSize, height: avatarSize }}
                        >
                            <AuthedImage
                                src={avatarSrc}
                                alt={displayName}
                                className="h-full w-full object-cover"
                                fallback={
                                    <div className="flex h-full w-full items-center justify-center bg-[#f29900]">
                                        <span className="text-white font-medium" style={{ fontSize: avatarSize * 0.32 }}>
                                            {initials}
                                        </span>
                                    </div>
                                }
                            />
                        </div>
                        {avatarOverlay}
                    </div>

                    <div className="flex-1 min-w-0 pt-1 sm:pt-[4.5rem] sm:pb-2">
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="text-xl font-medium text-[#202124] truncate">{displayName}</h1>
                            {badge}
                        </div>
                        {subtitle && <p className="text-sm text-[#5f6368] mt-1.5 truncate">{subtitle}</p>}
                        {email && <p className="text-xs text-[#5f6368] mt-1 truncate">{email}</p>}
                    </div>

                    {actions && <div className="flex-shrink-0 pb-2 sm:pb-3 sm:self-end">{actions}</div>}
                </div>
            </div>
        </div>
    )
}

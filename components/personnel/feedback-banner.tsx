"use client";

import { AlertCircle, CheckCircle2, Info, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "error" | "success" | "info" | "warning";

const STYLES: Record<Variant, { box: string; icon: typeof AlertCircle }> = {
    error: { box: "bg-red-50 border-red-200 text-red-800", icon: AlertCircle },
    success: { box: "bg-green-50 border-green-200 text-green-800", icon: CheckCircle2 },
    info: { box: "bg-blue-50 border-blue-200 text-blue-800", icon: Info },
    warning: { box: "bg-amber-50 border-amber-200 text-amber-900", icon: WifiOff },
};

export function FeedbackBanner({
    variant,
    message,
    className,
    onRetry,
}: {
    variant: Variant;
    message: string;
    className?: string;
    onRetry?: () => void;
}) {
    const { box, icon: Icon } = STYLES[variant];
    return (
        <div className={cn("flex items-start gap-2 border rounded-lg px-3 py-2.5 text-sm", box, className)}>
            <Icon className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
                <p>{message}</p>
                {onRetry && (
                    <button type="button" onClick={onRetry} className="mt-1 text-xs font-medium underline">
                        Réessayer
                    </button>
                )}
            </div>
        </div>
    );
}

"use client"

import { FormLabel } from "@/components/ui/form"

export function RequiredMark() {
    return (
        <span className="text-red-500 ml-0.5" aria-hidden="true">
            *
        </span>
    )
}

export function RequiredFormLabel({
    children,
    className,
    ...props
}: React.ComponentProps<typeof FormLabel>) {
    return (
        <FormLabel className={className} {...props}>
            {children}
            <RequiredMark />
        </FormLabel>
    )
}

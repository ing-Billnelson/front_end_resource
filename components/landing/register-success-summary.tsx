"use client"

import { buildSignUpDisplayEntries } from "@/lib/auth/sign-up-display"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

interface RegisterSuccessSummaryProps {
    data: Record<string, any>
}

export function RegisterSuccessSummary({ data }: RegisterSuccessSummaryProps) {
    const entries = buildSignUpDisplayEntries(data)

    return (
        <div className="space-y-4">
            <div className="flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2.5">
                <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                    <p className="text-sm font-semibold text-green-800">Compte créé avec succès</p>
                    <p className="text-xs text-green-700 mt-0.5">
                        Voici le récapitulatif renvoyé par le serveur après votre inscription.
                    </p>
                </div>
            </div>

            <div className="rounded-lg border border-gray-200 divide-y divide-gray-100 max-h-72 overflow-y-auto">
                {entries.map(({ key, label, value }) => (
                    <div key={key} className="px-3 py-2.5 grid grid-cols-[minmax(0,42%)_1fr] gap-3 text-sm">
                        <span className="text-gray-500">{label}</span>
                        {key === "authorities" && value !== "—" ? (
                            <div className="flex flex-wrap gap-1 justify-end">
                                {value.split(", ").map((role) => (
                                    <Badge key={role} variant="secondary" className="text-[10px]">
                                        {role}
                                    </Badge>
                                ))}
                            </div>
                        ) : (
                            <span className="text-gray-900 font-medium text-right break-all">{value}</span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

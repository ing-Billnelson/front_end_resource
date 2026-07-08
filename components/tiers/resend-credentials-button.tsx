"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { KeyRound, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { useTiersStore } from "@/lib/tiers/store"
import type { Tier } from "@/types/tiers"

type ResendCredentialsButtonProps = {
    tier: Pick<Tier, "id" | "type" | "email">
}

export function ResendCredentialsButton({ tier }: ResendCredentialsButtonProps) {
    const { resendCredentials } = useTiersStore()
    const [isResending, setIsResending] = useState(false)
    const hasEmail = Boolean(tier.email?.trim())

    return (
        <Button
            variant="outline"
            size="sm"
            disabled={isResending || !hasEmail}
            title={hasEmail ? undefined : "Ajoutez un email au tiers pour renvoyer les identifiants portail"}
            onClick={async () => {
                if (!hasEmail) {
                    toast.error("Ajoutez d'abord un email au tiers.")
                    return
                }
                setIsResending(true)
                try {
                    await resendCredentials(tier.id, tier.type)
                    toast.success(
                        "Identifiants portail régénérés. Si le tiers ne reçoit rien, vérifiez que SMTP est configuré côté serveur (SPRING_MAIL_HOST).",
                    )
                } catch (e: unknown) {
                    const message = e instanceof Error ? e.message : "Erreur lors de l'envoi des identifiants"
                    toast.error(message)
                } finally {
                    setIsResending(false)
                }
            }}
        >
            {isResending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <KeyRound className="mr-2 h-4 w-4" />
            )}
            Renvoyer identifiants
        </Button>
    )
}

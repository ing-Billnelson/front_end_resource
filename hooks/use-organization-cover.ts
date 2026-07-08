"use client"

import { useEffect, useState } from "react"
import { OrganizationsService } from "@/lib/services/OrganizationsService"
import { ensureApiSession } from "@/lib/auth/ensure-session"
import { useAuthStore } from "@/lib/stores/auth.store"

/**
 * Logo de l'organisation active de l'utilisateur — pour la photo de couverture
 * des fiches profil (tiers, settings…).
 */
export function useOrganizationCover() {
    const organizationId = useAuthStore((s) => s.organizationId)
    const fallbackLogo = useAuthStore((s) => s.user?.orgLogoUri)
    const [logoUri, setLogoUri] = useState<string | undefined>(fallbackLogo)
    const [orgName, setOrgName] = useState<string | undefined>()

    useEffect(() => {
        let cancelled = false
        ;(async () => {
            const session = await ensureApiSession()
            if (!session || cancelled) {
                if (!cancelled) setLogoUri(fallbackLogo)
                return
            }
            try {
                const orgs = await OrganizationsService.getMyOrganizations()
                if (cancelled) return
                const active =
                    orgs.find((o: { id?: string }) => o.id === organizationId) ?? orgs[0]
                const nextLogo = active?.logoUri ?? active?.logoUrl ?? fallbackLogo
                setLogoUri(nextLogo || undefined)
                setOrgName(active?.name)
                // Keep auth store in sync so other screens benefit without a second fetch
                if (nextLogo && nextLogo !== fallbackLogo) {
                    const state = useAuthStore.getState()
                    if (state.token && state.user) {
                        state.setAuth(
                            state.token,
                            { ...state.user, orgLogoUri: nextLogo },
                            state.tenantId ?? undefined,
                        )
                    }
                }
            } catch {
                if (!cancelled) {
                    setLogoUri(fallbackLogo)
                }
            }
        })()
        return () => {
            cancelled = true
        }
    }, [organizationId, fallbackLogo])

    return { orgLogoUri: logoUri, orgName }
}

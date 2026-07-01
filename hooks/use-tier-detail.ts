"use client"

import { useEffect, useState } from "react"
import { useTiersStore } from "@/lib/tiers/store"
import type { Tier, TierType } from "@/types/tiers"

/** Charge un tiers par ID + hydrate email/téléphone depuis le carnet d'adresses. */
export function useTierDetail(tierId: string | undefined, type: TierType) {
    const tiers = useTiersStore((s) => s.tiers)
    const fetchTierDetail = useTiersStore((s) => s.fetchTierDetail)
    const [loading, setLoading] = useState(Boolean(tierId))

    useEffect(() => {
        if (!tierId) {
            setLoading(false)
            return
        }
        let cancelled = false
        setLoading(true)
        fetchTierDetail(tierId, type)
            .catch(() => undefined)
            .finally(() => {
                if (!cancelled) setLoading(false)
            })
        return () => {
            cancelled = true
        }
    }, [tierId, type, fetchTierDetail])

    const tier = tiers.find((t) => t.id === tierId && t.type === type) as Tier | undefined

    return { tier, loading }
}

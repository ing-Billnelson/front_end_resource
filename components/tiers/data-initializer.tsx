"use client"

import { useEffect } from 'react'
import { useTiersStore } from '@/lib/tiers/store'
import { useAuthStore } from '@/lib/stores/auth.store'

export function TiersDataInitializer() {
    const fetchTiers = useTiersStore((s) => s.fetchTiers)
    const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

    useEffect(() => {
        if (!isAuthenticated) return
        // fetchTiers calls resolveOrganizationId() internally — works even when
        // organizationId is not yet in the store (stale session, first login, etc.)
        fetchTiers()
    }, [isAuthenticated, fetchTiers])

    return null
}

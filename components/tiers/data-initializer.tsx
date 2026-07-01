"use client"

import { useEffect } from 'react'
import { useTiersStore } from '@/lib/tiers/store'
import { useAuthStore } from '@/lib/stores/auth.store'
import { ensureApiSession } from '@/lib/auth/ensure-session'

export function TiersDataInitializer() {
    const fetchTiers = useTiersStore((s) => s.fetchTiers)
    const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
    const organizationId = useAuthStore((s) => s.organizationId)

    useEffect(() => {
        if (!isAuthenticated) return
        ensureApiSession().then((session) => {
            if (session) fetchTiers()
        })
    }, [isAuthenticated, organizationId, fetchTiers])

    return null
}

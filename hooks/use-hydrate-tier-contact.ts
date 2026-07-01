"use client"

import { useEffect } from "react"
import { useTiersStore } from "@/lib/tiers/store"

/** Complète email / téléphone si absents (ex. après chargement liste). */
export function useHydrateTierContact(
    tierId?: string,
    email?: string | null,
    phoneNumber?: string | null,
) {
    const hydrateTierContact = useTiersStore((s) => s.hydrateTierContact)

    useEffect(() => {
        if (!tierId) return
        const needsEmail = !email?.trim()
        const needsPhone = !phoneNumber?.trim()
        if (!needsEmail && !needsPhone) return
        hydrateTierContact(tierId)
    }, [tierId, email, phoneNumber, hydrateTierContact])
}

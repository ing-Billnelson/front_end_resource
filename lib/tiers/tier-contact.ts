import { API_PREFIX, clientAuthHeaders } from "@/lib/api-config"
import { unwrap } from "@/lib/api-envelope"
import { buildApiSessionHeaders } from "@/lib/auth/ensure-session"
import type { ContactResponse } from "@/lib/generated/models/ContactResponse"
import type { Tier } from "@/types/tiers"

function pickPrimaryContact(contacts: ContactResponse[]): ContactResponse | undefined {
    return contacts.find((c) => c.isFavorite) ?? contacts[0]
}

async function contactsRequest<T>(
    path: string,
    init: RequestInit = {},
): Promise<{ ok: true; data: T } | { ok: false; status: number }> {
    try {
        const headers = await buildApiSessionHeaders()
        const url = path.startsWith("/api/")
            ? `${API_PREFIX}${path.replace(/^\/api/, "")}`
            : `${API_PREFIX}${path}`

        const res = await fetch(url, {
            ...init,
            headers: {
                "Content-Type": "application/json",
                ...clientAuthHeaders(),
                ...headers,
                ...(init.headers ?? {}),
            },
        })

        if (!res.ok) {
            return { ok: false, status: res.status }
        }

        if (res.status === 204) {
            return { ok: true, data: {} as T }
        }

        const json = await res.json()
        return { ok: true, data: unwrap<T>(json) }
    } catch {
        return { ok: false, status: 0 }
    }
}

/** Charge email / téléphone depuis le carnet d'adresses (silencieux si endpoint indisponible). */
export async function loadTierContactFields(thirdPartyId: string): Promise<{
    email?: string
    phoneNumber?: string
    fax?: string
}> {
    const result = await contactsRequest<ContactResponse[]>(
        `/api/third-parties/${thirdPartyId}/contacts`,
    )
    if (!result.ok) return {}

    const list = Array.isArray(result.data) ? result.data : []
    const primary = pickPrimaryContact(list)
    if (!primary) return {}

    return {
        email: primary.email ?? undefined,
        phoneNumber: primary.phoneNumber ?? undefined,
        fax: primary.faxNumber ?? undefined,
    }
}

function mergeContactIntoTier(tier: Tier, contact: Awaited<ReturnType<typeof loadTierContactFields>>): Tier {
    if (!contact.email && !contact.phoneNumber && !contact.fax) return tier
    return {
        ...tier,
        // Prefer native third_party fields (S1) over address-book when already present.
        ...(contact.email && !tier.email ? { email: contact.email } : {}),
        ...(contact.phoneNumber && !tier.phoneNumber ? { phoneNumber: contact.phoneNumber } : {}),
        ...(contact.fax && !(tier as { fax?: string }).fax ? { fax: contact.fax } : {}),
    } as Tier
}

/** Hydrate un seul tiers avec son contact principal (fiche détail). */
export async function hydrateTierWithContact(tier: Tier): Promise<Tier> {
    if (!tier.id) return tier
    const contact = await loadTierContactFields(tier.id)
    return mergeContactIntoTier(tier, contact)
}

/** Enrichit une liste de tiers avec leurs contacts (concurrence limitée). */
export async function enrichTiersWithContacts(tiers: Tier[], concurrency = 4): Promise<Tier[]> {
    if (tiers.length === 0) return tiers
    const result = [...tiers]
    for (let i = 0; i < tiers.length; i += concurrency) {
        const batch = tiers.slice(i, i + concurrency)
        const hydrated = await Promise.all(batch.map((t) => hydrateTierWithContact(t)))
        hydrated.forEach((t, j) => {
            result[i + j] = t
        })
    }
    return result
}

/** Crée ou remplace le contact principal (email, téléphone, fax). */
export async function upsertTierPrimaryContact(
    thirdPartyId: string,
    tierData: Record<string, any>,
): Promise<boolean> {
    const hasContact = Boolean(tierData.email || tierData.phoneNumber || tierData.fax)
    if (!hasContact) return true

    const listResult = await contactsRequest<ContactResponse[]>(
        `/api/third-parties/${thirdPartyId}/contacts`,
    )

    if (listResult.ok) {
        const list = Array.isArray(listResult.data) ? listResult.data : []
        const primary = pickPrimaryContact(list)
        if (primary?.id) {
            const del = await contactsRequest<void>(
                `/api/third-parties/${thirdPartyId}/contacts/${primary.id}`,
                { method: "DELETE" },
            )
            if (!del.ok && del.status >= 500) {
                console.warn("upsertTierPrimaryContact delete:", del.status)
            }
        }
    }

    const create = await contactsRequest<ContactResponse>(
        `/api/third-parties/${thirdPartyId}/contacts`,
        {
            method: "POST",
            body: JSON.stringify({
                email: tierData.email || undefined,
                phoneNumber: tierData.phoneNumber || undefined,
                faxNumber: tierData.fax || undefined,
                isFavorite: true,
                isEmailVerified: false,
                isPhoneNumberVerified: false,
            }),
        },
    )

    if (!create.ok) {
        console.warn("upsertTierPrimaryContact create:", create.status)
        return false
    }

    return true
}

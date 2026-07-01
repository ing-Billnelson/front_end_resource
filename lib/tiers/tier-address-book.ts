import { API_PREFIX, clientAuthHeaders } from "@/lib/api-config"
import { unwrap } from "@/lib/api-envelope"
import { buildApiSessionHeaders } from "@/lib/auth/ensure-session"
import { NestedAddressRequest } from "@/lib/generated/models/NestedAddressRequest"
import { upsertTierPrimaryContact } from "@/lib/tiers/tier-contact"

async function tierRequestHeaders(): Promise<Record<string, string>> {
    const sessionHeaders = await buildApiSessionHeaders()
    return {
        "Content-Type": "application/json",
        ...clientAuthHeaders(),
        ...sessionHeaders,
    }
}

/** Persist contact & address via the third-party address book after create/update. */
export async function syncTierAddressBook(
    thirdPartyId: string,
    tierData: Record<string, any>,
): Promise<void> {
    const headers = await tierRequestHeaders()
    const hasContact = Boolean(tierData.email || tierData.phoneNumber || tierData.fax)
    const hasAddress = Boolean(tierData.address || tierData.city || tierData.postalCode)

    const tasks: Promise<void>[] = []

    if (hasContact) {
        tasks.push(
            upsertTierPrimaryContact(thirdPartyId, tierData).then((ok) => {
                if (!ok) {
                    console.warn("syncTierAddressBook: contact non synchronisé (endpoint indisponible)")
                }
            }),
        )
    }

    if (hasAddress && tierData.address) {
        tasks.push(
            fetch(`${API_PREFIX}/third-parties/${thirdPartyId}/addresses`, {
                method: "POST",
                headers,
                body: JSON.stringify({
                    type: NestedAddressRequest.type.HEADQUARTER,
                    addressLine1: tierData.address,
                    addressLine2: tierData.addressComplement || undefined,
                    city: tierData.city || undefined,
                    postalCode: tierData.postalCode || undefined,
                    informalDescription: tierData.country || undefined,
                    isDefault: true,
                }),
            }).then(async (res) => {
                if (!res.ok) {
                    console.warn("syncTierAddressBook address:", res.status, await res.text().catch(() => ""))
                } else {
                    unwrap(await res.json())
                }
            }),
        )
    }

    await Promise.allSettled(tasks)
}

import { API_PREFIX, clientAuthHeaders, unwrap } from "@/lib/api"
import { getStoredOrganizationId, getStoredTenantId, getStoredToken } from "@/lib/stores/auth.store"
import { NestedAddressRequest } from "@/lib/generated/models/NestedAddressRequest"

function tierRequestHeaders(): Record<string, string> {
    const token = getStoredToken()
    const tenantId = getStoredTenantId()
    const organizationId = getStoredOrganizationId()
    return {
        "Content-Type": "application/json",
        ...clientAuthHeaders(),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(tenantId ? { "X-Tenant-Id": tenantId } : {}),
        ...(organizationId ? { "X-Organization-Id": organizationId } : {}),
    }
}

/** Persist contact & address via the third-party address book after core tier creation. */
export async function syncTierAddressBook(
    thirdPartyId: string,
    tierData: Record<string, any>,
): Promise<void> {
    const headers = tierRequestHeaders()
    const hasContact = Boolean(tierData.email || tierData.phoneNumber || tierData.fax)
    const hasAddress = Boolean(tierData.address || tierData.city || tierData.postalCode)

    const tasks: Promise<void>[] = []

    if (hasContact) {
        tasks.push(
            fetch(`${API_PREFIX}/third-parties/${thirdPartyId}/contacts`, {
                method: "POST",
                headers,
                body: JSON.stringify({
                    email: tierData.email || undefined,
                    phoneNumber: tierData.phoneNumber || undefined,
                    faxNumber: tierData.fax || undefined,
                    isFavorite: true,
                    isEmailVerified: false,
                    isPhoneNumberVerified: false,
                }),
            }).then(async (res) => {
                if (!res.ok) {
                    console.warn("syncTierAddressBook contact:", await res.text())
                } else {
                    unwrap(await res.json())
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
                    console.warn("syncTierAddressBook address:", await res.text())
                } else {
                    unwrap(await res.json())
                }
            }),
        )
    }

    await Promise.allSettled(tasks)
}

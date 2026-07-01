import { describe, it, expect } from "vitest"
import { buildUpdateTierPayload, mergeTierAfterUpdate } from "@/lib/tiers/backend-mapper"

const existingClient = {
    id: "c1",
    type: "client" as const,
    name: "Client Alpha",
    code: "CLI-001",
    active: true,
    roles: ["CUSTOMER"],
    prospect: false,
}

describe("buildUpdateTierPayload", () => {
    it("inclut code, name et roles obligatoires pour le PATCH backend", () => {
        const payload = buildUpdateTierPayload(existingClient, "client", { name: "Client Alpha Updated" })

        expect(payload.code).toBe("CLI-001")
        expect(payload.name).toBe("Client Alpha Updated")
        expect(payload.roles).toEqual(["CUSTOMER"])
        expect(payload.prospect).toBe(false)
        expect(payload.enabled).toBe(true)
    })

    it("utilise le rôle par défaut si absent du tiers existant", () => {
        const payload = buildUpdateTierPayload(
            { name: "Fournisseur", code: "SUP-1" },
            "fournisseur",
            { name: "Fournisseur Beta" },
        )

        expect(payload.roles).toEqual(["SUPPLIER"])
        expect(payload.prospect).toBe(false)
    })

    it("marque prospect=true pour les prospects", () => {
        const payload = buildUpdateTierPayload(
            { name: "Lead", code: "PRO-1" },
            "prospect",
            { name: "Lead qualifié" },
        )

        expect(payload.roles).toEqual(["PROSPECT"])
        expect(payload.prospect).toBe(true)
    })

    it("mappe active vers enabled", () => {
        const payload = buildUpdateTierPayload(existingClient, "client", { active: false })
        expect(payload.enabled).toBe(false)
    })

    it("inclut vatSubject même à false", () => {
        const payload = buildUpdateTierPayload(
            { ...existingClient, vatSubject: false },
            "client",
            { vatSubject: true },
        )
        expect(payload.vatSubject).toBe(true)
    })

    it("n'inclut pas les champs contact frontend (email, phone…)", () => {
        const payload = buildUpdateTierPayload(existingClient, "client", {
            name: "Client Alpha",
            email: "test@example.com",
            phoneNumber: "+237600000000",
            address: "Douala",
        })

        expect(payload.email).toBeUndefined()
        expect(payload.phoneNumber).toBeUndefined()
        expect(payload.address).toBeUndefined()
    })
})

describe("mergeTierAfterUpdate", () => {
    it("conserve les champs contact du formulaire après réponse backend partielle", () => {
        const existing = {
            id: "c1",
            type: "client" as const,
            name: "Ancien",
            email: "old@example.com",
            phoneNumber: "+237600000001",
            address: "Yaoundé",
        }
        const updates = {
            name: "Nouveau",
            email: "new@example.com",
            phoneNumber: "+237600000002",
        }
        const backend = { id: "c1", name: "Nouveau", displayName: "Nouveau" }

        const merged = mergeTierAfterUpdate(existing, updates, backend, "client") as Record<string, any>

        expect(merged.name).toBe("Nouveau")
        expect(merged.email).toBe("new@example.com")
        expect(merged.phoneNumber).toBe("+237600000002")
    })
})

import { describe, expect, it, vi, beforeEach } from "vitest"
import { forgotPasswordFlow, mapLoginSession } from "@/lib/auth/auth-flow"

describe("mapLoginSession", () => {
    it("extrait token, tenantId et organizationId", () => {
        const mapped = mapLoginSession({
            id: "user-1",
            email: "test@example.com",
            accessToken: "tok",
            tenantId: "tenant-1",
            actorId: "actor-1",
            authorities: ["ROLE_USER"],
            organizations: [{ organizationId: "org-1" }],
        })
        expect(mapped.token).toBe("tok")
        expect(mapped.tenantId).toBe("tenant-1")
        expect(mapped.organizationId).toBe("org-1")
    })
})

describe("forgotPasswordFlow", () => {
    beforeEach(() => {
        vi.restoreAllMocks()
    })

    it("enchaîne forgot-password puis password-reset/issue pour un seul contexte", async () => {
        const fetchMock = vi.fn()
            .mockResolvedValueOnce({
                status: 200,
                text: async () => JSON.stringify({
                    success: true,
                    data: {
                        principal: "a@b.com",
                        matchingAccountCount: 1,
                        selectionToken: "sel-token",
                        contexts: [{ contextId: "ctx-1", email: "a@b.com" }],
                    },
                }),
            })
            .mockResolvedValueOnce({
                status: 200,
                text: async () => JSON.stringify({
                    success: true,
                    data: { deliveryMode: "SMTP" },
                }),
            })
        vi.stubGlobal("fetch", fetchMock)

        const result = await forgotPasswordFlow("a@b.com")
        expect(result.issued).toBe(true)
        expect(result.deliveryMode).toBe("SMTP")
        expect(fetchMock).toHaveBeenCalledTimes(2)
        expect(fetchMock.mock.calls[1][0]).toContain("/auth/password-reset/issue")
    })
})

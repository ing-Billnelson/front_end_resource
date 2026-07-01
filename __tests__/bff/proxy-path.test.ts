import { describe, it, expect } from "vitest"
import { proxyAssetUrl, BFF_PROXY_BASE } from "@/lib/bff/proxy-path"

describe("proxyAssetUrl", () => {
    it("convertit /api/files/{id} vers le BFF", () => {
        expect(proxyAssetUrl("/api/files/abc-123")).toBe(`${BFF_PROXY_BASE}/files/abc-123`)
    })

    it("est idempotent pour les URLs déjà proxifiées", () => {
        const proxied = `${BFF_PROXY_BASE}/files/abc-123`
        expect(proxyAssetUrl(proxied)).toBe(proxied)
    })

    it("ne double pas le préfixe /api/proxy", () => {
        expect(proxyAssetUrl("/api/proxy/files/abc-123")).toBe(`${BFF_PROXY_BASE}/files/abc-123`)
    })

    it("accepte un UUID nu (logoId)", () => {
        const id = "550e8400-e29b-41d4-a716-446655440000"
        expect(proxyAssetUrl(id)).toBe(`${BFF_PROXY_BASE}/files/${id}`)
    })

    it("laisse les URLs http(s) inchangées", () => {
        const url = "https://ui-avatars.com/api/?name=ACME"
        expect(proxyAssetUrl(url)).toBe(url)
    })
})

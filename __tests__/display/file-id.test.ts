import { describe, it, expect } from "vitest"
import { extractStoredFileId, toBackendFileUri } from "@/lib/display/file-id"

describe("extractStoredFileId", () => {
    const id = "6cb06104-f1b0-4ac2-8d77-c4e69bd1435a"

    it("accepte un UUID nu", () => {
        expect(extractStoredFileId(id)).toBe(id)
    })

    it("accepte /api/files/{id}", () => {
        expect(extractStoredFileId(`/api/files/${id}`)).toBe(id)
    })

    it("accepte /api/proxy/files/{id}", () => {
        expect(extractStoredFileId(`/api/proxy/files/${id}`)).toBe(id)
    })
})

describe("toBackendFileUri", () => {
    const id = "6cb06104-f1b0-4ac2-8d77-c4e69bd1435a"

    it("normalise une URL BFF vers le chemin backend", () => {
        expect(toBackendFileUri(`/api/proxy/files/${id}`)).toBe(`/api/files/${id}`)
    })
})

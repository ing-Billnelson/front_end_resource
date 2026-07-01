export class FetchTimeoutError extends Error {
    constructor(message = "Le serveur met trop de temps à répondre. Réessayez ou vérifiez les logs backend.") {
        super(message)
        this.name = "FetchTimeoutError"
    }
}

export class FetchAbortedError extends Error {
    constructor(message = "Requête annulée.") {
        super(message)
        this.name = "FetchAbortedError"
    }
}

function isNetworkFailure(error: unknown): boolean {
    if (!(error instanceof Error)) return false
    const msg = error.message?.toLowerCase() ?? ""
    return error.name === "TypeError"
        || msg.includes("failed to fetch")
        || msg.includes("networkerror")
        || msg.includes("network request failed")
}

export async function fetchWithTimeout(
    input: RequestInfo | URL,
    init: RequestInit = {},
    timeoutMs = 120_000,
): Promise<Response> {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

    const onExternalAbort = () => controller.abort()
    if (init.signal) {
        if (init.signal.aborted) {
            clearTimeout(timeoutId)
            throw new FetchAbortedError()
        }
        init.signal.addEventListener("abort", onExternalAbort, { once: true })
    }

    try {
        return await fetch(input, { ...init, signal: controller.signal })
    } catch (error: any) {
        if (error?.name === "AbortError") {
            if (init.signal?.aborted) {
                throw new FetchAbortedError()
            }
            throw new FetchTimeoutError()
        }
        if (isNetworkFailure(error)) {
            const url = typeof input === "string" ? input : input.toString()
            throw new Error(
                `Impossible de joindre le backend (${url}). Vérifiez que le serveur KSM est démarré et que le proxy BFF (/api/proxy) est accessible.`,
            )
        }
        throw error
    } finally {
        clearTimeout(timeoutId)
        init.signal?.removeEventListener("abort", onExternalAbort)
    }
}

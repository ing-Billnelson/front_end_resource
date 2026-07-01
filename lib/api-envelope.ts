/** Backend responses are wrapped in `{ success, data, message, errorCode }`. */
type ApiEnvelope<T> = { success?: boolean; data?: T; message?: string; errorCode?: string };

/** Unwraps an `ApiResponse` envelope, returning `.data` (or the raw body if not enveloped). */
export const unwrap = <T>(body: unknown): T => {
    if (body && typeof body === "object" && "data" in body && ("success" in body || "message" in body)) {
        return (body as ApiEnvelope<T>).data as T;
    }
    return body as T;
};

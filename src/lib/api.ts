import { createClient } from "@/lib/supabase/server";

export class ApiError extends Error {
    constructor(
        readonly status: number,
        message: string,
    ) {
        super(message);
    }
}

interface ApiOptions {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    body?: unknown;
    token?: string;
    timeoutMs?: number;
}

/** Long enough for a sleeping API to wake up. */
const WAKE_UP_MS = 90_000;

/** Calls the API in `backend/`. Runs on the server only: the browser never talks to the API. */
export async function api<T = void>(
    path: string,
    { method = "GET", body, token, timeoutMs = WAKE_UP_MS }: ApiOptions = {},
): Promise<T> {
    const baseUrl = process.env.API_URL;
    if (!baseUrl) throw new Error("Missing API_URL. Set it in .env.local.");

    const response = await fetch(`${baseUrl.replace(/\/+$/, "")}${path}`, {
        method,
        headers: {
            ...(body === undefined
                ? {}
                : { "Content-Type": "application/json" }),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs),
    });

    if (!response.ok) {
        const text = await response.text();
        throw new ApiError(
            response.status,
            `${method} ${path}: ${response.status} ${text.slice(0, 200)}`,
        );
    }
    return (response.status === 204 ? undefined : await response.json()) as T;
}

/** The same, as the signed-in person. Check `getCurrentUser()` first. */
export async function apiAsUser<T = void>(
    path: string,
    options: Omit<ApiOptions, "token"> = {},
): Promise<T> {
    const supabase = await createClient();
    const { data } = await supabase.auth.getSession();
    // Without a session the API answers 401. It checks the token itself, so reading it from the cookie is safe.
    return api<T>(path, { ...options, token: data.session?.access_token });
}

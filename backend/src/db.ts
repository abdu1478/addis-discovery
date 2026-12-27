import {
    createClient,
    type PostgrestError,
    type SupabaseClient,
} from "@supabase/supabase-js";
import { HttpError } from "./errors.js";

export interface DbConfig {
    supabaseUrl: string;
    supabaseKey: string;
}

declare module "fastify" {
    interface FastifyRequest {
        /** Supabase, acting as whoever sent the request. */
        db: SupabaseClient;
    }
}

const TIMEOUT_MS = 10_000;

/** Without a token, queries run as an anonymous visitor. */
export function createDb(
    { supabaseUrl, supabaseKey }: DbConfig,
    token?: string,
): SupabaseClient {
    return createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false, autoRefreshToken: false },
        // Fail fast when the database is down: the site has its own fallback.
        db: { retry: false },
        global: {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
            fetch: (input, init) =>
                fetch(input, {
                    ...init,
                    signal: AbortSignal.timeout(TIMEOUT_MS),
                }),
        },
    });
}

export const UNIQUE_VIOLATION = "23505";
const FOREIGN_KEY_VIOLATION = "23503";
const CHECK_VIOLATION = "23514";
const PERMISSION_DENIED = "42501";

/** Turns a database error into the matching HTTP error. */
export function toHttpError(error: PostgrestError): Error {
    // PGRST300 to PGRST303: the token is missing, invalid or expired.
    if (error.code?.startsWith("PGRST30"))
        return new HttpError(401, "Sign in again.");
    if (error.code === PERMISSION_DENIED)
        return new HttpError(403, "Not allowed.");
    if (error.code === FOREIGN_KEY_VIOLATION)
        return new HttpError(404, "Event not found.");
    if (error.code === CHECK_VIOLATION)
        return new HttpError(400, "The event has a value that is not allowed.");
    return new Error(`Database: ${error.code} ${error.message}`);
}

import { createClient } from "@supabase/supabase-js";
import { getSupabaseEnv } from "./env";

/** Reads public data as an anonymous visitor. Uses no cookies, so it is safe inside "use cache". */
export function createPublicClient() {
  const { url, key } = getSupabaseEnv();
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    // Give up quickly: visitors see demo events instead of waiting through retries.
    db: { retry: false, timeout: 5000 },
  });
}

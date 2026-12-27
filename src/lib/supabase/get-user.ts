import { cookies } from "next/headers";
import { connection } from "next/server";
import { cache } from "react";
import { isSupabaseAuthCookie } from "./auth-cookie";
import { createClient } from "./server";

/**
 * The signed-in user, or null. Safe to call from any Server Component, as often as you like:
 * - visitors with no session cookie return null immediately, with no request to Supabase;
 * - for everyone else the lookup runs once per request (React cache), and Supabase validates the token.
 */
export const getCurrentUser = cache(async () => {
  // Session lookups depend on the visitor, so they must render per request, never ahead of time.
  await connection();
  const cookieStore = await cookies();
  if (!cookieStore.getAll().some((cookie) => isSupabaseAuthCookie(cookie.name))) return null;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
});

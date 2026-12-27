/**
 * Supabase stores the session in "sb-<project>-auth-token" (split into ".0", ".1" ... when large).
 * The PKCE helper cookie "sb-<project>-auth-token-code-verifier" is NOT a session, so it must not match.
 */
export function isSupabaseAuthCookie(name: string): boolean {
  return /^sb-.+-auth-token(\.\d+)?$/.test(name);
}

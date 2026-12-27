/**
 * Session cookies are HTTP-only: page scripts cannot read them, which limits the damage of an XSS bug.
 * All sign-in and session work happens on the server, so the browser never needs to read them.
 * If you later use a Supabase *browser* client to read the session, remove `httpOnly` here and in proxy.ts.
 */
export const authCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
} as const;

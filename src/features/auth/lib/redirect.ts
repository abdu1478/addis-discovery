import { routes } from "@/config/routes";

const FALLBACK = "/";
const PROBE_ORIGIN = "http://redirect.invalid";

/**
 * Accepts only a path on this site ("/events?x=1"). Anything else (other domains, "//evil.com",
 * "/\evil.com", javascript: URLs, control characters) falls back to the home page.
 * Always pass user-controlled `next` values through this before redirecting.
 */
export function safeRedirectPath(value: string | null | undefined, fallback: string = FALLBACK): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return fallback;
  if (value.includes("\\") || /[\u0000-\u001f\u007f]/.test(value)) return fallback;

  try {
    const url = new URL(value, PROBE_ORIGIN);
    if (url.origin !== PROBE_ORIGIN) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

/** The URL Supabase sends people back to after Google sign-in, email confirmation or a reset link. */
export function buildCallbackUrl(origin: string, next: string): string {
  return `${origin}${routes.callback}?next=${encodeURIComponent(safeRedirectPath(next))}`;
}

/** Keeps the post-login destination when moving between sign-in and sign-up. */
export function withNext(path: string, next: string): string {
  return next === FALLBACK ? path : `${path}?next=${encodeURIComponent(next)}`;
}

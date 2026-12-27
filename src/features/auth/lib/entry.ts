import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";

const AUTH_PAGES: readonly string[] = [routes.signIn, routes.signUp, routes.forgotPassword];
const AUTH_RETURN_PARAMS = ["code", "token_hash", "error"] as const;

/**
 * Sign-in only works when it starts and ends on the same domain, because the cookie that proves who started it stays there.
 * Returns where to send a request that would break that, or null.
 */
export function authEntryRedirect(requestUrl: string, host: string | null): URL | null {
    const url = new URL(requestUrl);
    const site = new URL(siteConfig.url);

    // Supabase falls back to its Site URL, the home page, when it does not accept the callback address.
    const isReturn = url.pathname === routes.home && AUTH_RETURN_PARAMS.some((name) => url.searchParams.has(name));

    // Vercel also serves production on its own longer addresses. Previews keep theirs.
    const isAlias =
        process.env.NEXT_PUBLIC_VERCEL_ENV === "production" &&
        host !== null &&
        host.endsWith(".vercel.app") &&
        host !== site.host;

    if (!isReturn && !(isAlias && AUTH_PAGES.includes(url.pathname))) return null;

    if (isReturn) url.pathname = routes.callback;
    if (isAlias) return new URL(`${url.pathname}${url.search}`, site);
    return url;
}

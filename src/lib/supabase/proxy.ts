import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { routes } from "@/config/routes";
import { safeRedirectPath } from "@/features/auth/lib/redirect";
import { isSupabaseAuthCookie } from "./auth-cookie";
import { authCookieOptions } from "./cookie-options";
import { getSupabaseEnv } from "./env";

/** People who are already signed in have no reason to see these pages. (Not reset-password: a reset signs them in.) */
const SIGNED_OUT_ONLY_PATHS: readonly string[] = [
    routes.signIn,
    routes.signUp,
    routes.forgotPassword,
];

/** Refreshes the Supabase session cookies on the way in, so they never go stale between visits. */
export async function updateSession(request: NextRequest) {
    // Anonymous visitors have nothing to refresh: skip Supabase entirely so public pages stay fast.
    if (
        !request.cookies
            .getAll()
            .some((cookie) => isSupabaseAuthCookie(cookie.name))
    ) {
        return NextResponse.next({ request });
    }

    let response = NextResponse.next({ request });
    const { url, key } = getSupabaseEnv();

    const supabase = createServerClient(url, key, {
        cookies: {
            getAll() {
                return request.cookies.getAll();
            },
            setAll(cookiesToSet) {
                cookiesToSet.forEach(({ name, value }) =>
                    request.cookies.set(name, value),
                );
                response = NextResponse.next({ request });
                cookiesToSet.forEach(({ name, value, options }) =>
                    response.cookies.set(name, value, {
                        ...options,
                        ...authCookieOptions,
                    }),
                );
            },
        },
    });

    // Do not run other code between createServerClient and getUser: it validates and refreshes the session.
    const {
        data: { user },
    } = await supabase.auth.getUser();

    const { pathname, searchParams } = request.nextUrl;
    const showsNotice = searchParams.has("notice");

    if (user && SIGNED_OUT_ONLY_PATHS.includes(pathname) && !showsNotice) {
        const redirectUrl = new URL(
            safeRedirectPath(searchParams.get("next")),
            request.url,
        );
        const redirectResponse = NextResponse.redirect(redirectUrl);
        response.cookies
            .getAll()
            .forEach((cookie) => redirectResponse.cookies.set(cookie));
        return redirectResponse;
    }

    return response;
}

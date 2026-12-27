import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { routes } from "@/config/routes";
import { safeRedirectPath } from "@/features/auth/lib/redirect";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
    const { searchParams, origin } = new URL(request.url);
    const next = safeRedirectPath(searchParams.get("next"));
    const base = resolveBaseUrl(request, origin);

    // A broken password-reset link should lead to "request a new link", not to the sign-in page.
    const failureTarget = next.startsWith(routes.resetPassword)
        ? routes.forgotPassword
        : routes.signIn;
    const failWith = (key: "callback" | "oauth" | "browser") =>
        NextResponse.redirect(`${base}${failureTarget}?error=${key}`);

    const providerError = searchParams.get("error");
    if (providerError) {
        // otp_expired: an email link that was already used or has expired. Anything else: the provider (Google) said no.
        return failWith(
            searchParams.get("error_code") === "otp_expired"
                ? "callback"
                : "oauth",
        );
    }

    const code = searchParams.get("code");
    const tokenHash = searchParams.get("token_hash");
    const type = searchParams.get("type") as EmailOtpType | null;

    const supabase = await createClient();
    let failed = true;
    let wrongBrowser = false;

    if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        failed = Boolean(error);
        wrongBrowser = error?.code === "pkce_code_verifier_not_found";
    } else if (tokenHash && type) {
        const { error } = await supabase.auth.verifyOtp({
            type,
            token_hash: tokenHash,
        });
        failed = Boolean(error);
    }

    if (failed) return failWith(wrongBrowser ? "browser" : "callback");

    return NextResponse.redirect(`${base}${next}`);
}

/** Behind a proxy or load balancer (Vercel) the real host is in x-forwarded-host. */
function resolveBaseUrl(request: NextRequest, origin: string): string {
    if (process.env.NODE_ENV === "development") return origin;
    const forwardedHost = request.headers.get("x-forwarded-host");
    return forwardedHost ? `https://${forwardedHost}` : origin;
}

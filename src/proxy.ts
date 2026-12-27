import { NextResponse, type NextRequest } from "next/server";
import { authEntryRedirect } from "@/features/auth/lib/entry";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
    if (request.method === "GET") {
        const target = authEntryRedirect(request.url, request.headers.get("host"));
        if (target) return NextResponse.redirect(target);
    }
    return updateSession(request);
}

export const config = {
    matcher: [
        "/((?!_next/static|_next/image|callback|images/|favicon.ico|icon.svg|manifest.webmanifest|robots.txt|sitemap.xml|opengraph-image|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico)$).*)",
    ],
};

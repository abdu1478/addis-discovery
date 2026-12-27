import type { Metadata } from "next";
import { Logo } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { routes } from "@/config/routes";

export const metadata: Metadata = {
    title: "Page not found",
    robots: { index: false, follow: false },
};

export default function NotFound() {
    return (
        <main className="grid min-h-dvh place-items-center px-6 py-24">
            <div className="flex max-w-lg flex-col items-center text-center">
                <Logo />
                <h1 className="text-heading mt-10 font-extrabold">
                    This page isn’t available
                </h1>
                <p className="text-foreground-muted mt-4 text-lg">
                    The link may be old, or the page may not be ready yet. Start
                    from the home page and find what’s on in Addis Ababa.
                </p>
                <ButtonLink href={routes.home} className="mt-8">
                    Back to home
                </ButtonLink>
            </div>
        </main>
    );
}

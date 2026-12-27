import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
    title: "Admin",
    robots: { index: false, follow: false },
};

/** Only the frame. Each page checks that the visitor is an admin. */
export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <SkipLink targetId="main-content" />
            <SiteHeader />
            <main id="main-content" tabIndex={-1} className="outline-none">
                <Container className="py-12">
                    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
                        {children}
                    </Suspense>
                </Container>
            </main>
        </>
    );
}

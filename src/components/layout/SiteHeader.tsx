import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Skeleton } from "@/components/ui/skeleton";
import { headerActions, mainNav } from "@/config/navigation";
import { HeaderAccount } from "./HeaderAccount";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

/**
 * Left: logo. Middle: the main pages. Right: account and one primary action.
 * Below 1024px everything except the logo moves into the menu button.
 */
export function SiteHeader() {
    return (
        <header className="sticky top-3 z-50 mt-3 px-3">
            <div className="text-foreground shadow-card relative mx-auto flex h-16 max-w-7xl items-center gap-6 rounded-full bg-white pr-2.5 pl-5">
                <Logo className="shrink-0" />

                <nav
                    aria-label="Primary"
                    className="hidden lg:flex lg:flex-1 lg:justify-center"
                >
                    {/* Highlights the current page. On pages with a [slug], the path is only known per request. */}
                    <Suspense>
                        <NavLinks items={mainNav} variant="desktop" />
                    </Suspense>
                </nav>

                <div className="hidden shrink-0 items-center gap-2 lg:flex">
                    {/* Reads the session cookie, so it streams in after the rest of the header. */}
                    <Suspense
                        fallback={
                            <Skeleton className="h-11 w-24 rounded-full" />
                        }
                    >
                        <HeaderAccount variant="desktop" />
                    </Suspense>
                    <ButtonLink
                        href={headerActions.listEvent.href}
                        variant="primary"
                        size="sm"
                    >
                        {headerActions.listEvent.label}
                    </ButtonLink>
                </div>

                <div className="ml-auto lg:hidden">
                    <Suspense
                        fallback={<Skeleton className="size-11 rounded-full" />}
                    >
                        <MobileNav
                            items={mainNav}
                            primaryAction={headerActions.listEvent}
                            accountSlot={
                                <Suspense
                                    fallback={
                                        <Skeleton className="h-11 w-full rounded-full" />
                                    }
                                >
                                    <HeaderAccount variant="mobile" />
                                </Suspense>
                            }
                        />
                    </Suspense>
                </div>
            </div>
        </header>
    );
}

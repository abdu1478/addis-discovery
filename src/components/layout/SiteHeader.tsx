import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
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
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 supports-[backdrop-filter]:bg-background/85 supports-[backdrop-filter]:backdrop-blur-md">
      <Container className="flex h-16 items-center gap-6 lg:h-20">
        <Logo className="shrink-0" />

        <nav aria-label="Primary" className="hidden lg:flex lg:flex-1 lg:justify-center">
          <NavLinks items={mainNav} variant="desktop" />
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          {/* Reads the session cookie, so it streams in after the rest of the header. */}
          <Suspense fallback={<Skeleton className="h-11 w-24 rounded-full" />}>
            <HeaderAccount variant="desktop" />
          </Suspense>
          <ButtonLink href={headerActions.listEvent.href} variant="primary" size="sm">
            {headerActions.listEvent.label}
          </ButtonLink>
        </div>

        <div className="ml-auto lg:hidden">
          <MobileNav
            items={mainNav}
            primaryAction={headerActions.listEvent}
            accountSlot={
              <Suspense fallback={<Skeleton className="h-11 w-full rounded-full" />}>
                <HeaderAccount variant="mobile" />
              </Suspense>
            }
          />
        </div>
      </Container>
    </header>
  );
}

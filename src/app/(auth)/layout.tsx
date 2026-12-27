import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { SkipLink } from "@/components/layout/SkipLink";

/** A focused layout for sign-in pages: logo, the form, nothing else to distract. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-background">
      <SkipLink targetId="main-content" />
      <header>
        <Container className="flex h-20 items-center">
          <Logo />
        </Container>
      </header>
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
    </div>
  );
}

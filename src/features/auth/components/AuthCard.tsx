import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

interface AuthCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

/** Shell for every auth page: the page's single h1, a short description, and the form area. */
export function AuthCard({ title, description, children }: AuthCardProps) {
  return (
    <Container className="flex justify-center py-10 sm:py-16">
      <div className="w-full max-w-md rounded-panel bg-surface p-6 shadow-card sm:p-10">
        <h1 className="font-display text-3xl font-extrabold tracking-tight">{title}</h1>
        <p className="mt-2 leading-relaxed text-foreground-muted">{description}</p>
        <div className="mt-8 space-y-6">{children}</div>
      </div>
    </Container>
  );
}

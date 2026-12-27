import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { headingId } from "@/lib/ids";
import { Container } from "./Container";

export type SectionTone = "base" | "surface" | "muted" | "inverse" | "primary" | "secondary";

const toneClasses: Record<SectionTone, string> = {
  base: "bg-background text-foreground",
  surface: "bg-surface text-foreground",
  muted: "bg-surface-muted text-foreground",
  inverse: "bg-surface-inverse text-foreground-inverse",
  primary: "bg-primary-700 text-white",
  secondary: "bg-secondary-800 text-white",
};

interface SectionProps {
  /** Becomes the element id. The section is labelled by the heading with id `${id}-heading`. */
  id: string;
  tone?: SectionTone;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

export function Section({ id, tone = "base", className, containerClassName, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId(id)}
      className={cn("py-16 sm:py-20 lg:py-28", toneClasses[tone], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

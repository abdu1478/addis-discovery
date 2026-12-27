import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { headingId } from "@/lib/ids";

interface SectionHeadingProps {
  /** The id of the parent Section. */
  sectionId: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  /** Use "inverse" on dark backgrounds. */
  tone?: "default" | "inverse";
  /** "small" when the content below is the headline. */
  size?: "default" | "small";
  className?: string;
}

export function SectionHeading({
  sectionId,
  title,
  description,
  align = "left",
  tone = "default",
  size = "default",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <h2 id={headingId(sectionId)} className={size === "small" ? "text-xl font-bold" : "font-poster text-heading"}>
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed",
            tone === "inverse" ? "text-foreground-inverse-muted" : "text-foreground-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

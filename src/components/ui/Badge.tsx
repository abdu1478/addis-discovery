import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { toneStyles, type Tone } from "./tone";

export type BadgeTone = Tone | "neutral" | "inverse";

const extraTones: Record<"neutral" | "inverse", string> = {
  neutral: "bg-surface-muted text-foreground",
  inverse: "bg-white/10 text-white ring-1 ring-white/25",
};

interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = "neutral", className, children }: BadgeProps) {
  const toneClass = tone === "neutral" || tone === "inverse" ? extraTones[tone] : toneStyles[tone].soft;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold",
        toneClass,
        className,
      )}
    >
      {children}
    </span>
  );
}

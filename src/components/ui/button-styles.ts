import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "accent" | "outline" | "ghost" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-interactive text-white hover:bg-interactive-hover",
  secondary: "bg-secondary-700 text-white hover:bg-secondary-800",
  accent: "bg-accent-400 text-ink-900 hover:bg-accent-300",
  outline:
    "border border-border-strong bg-surface text-foreground hover:border-interactive hover:bg-interactive-subtle hover:text-interactive-hover",
  ghost: "text-foreground hover:bg-interactive-subtle hover:text-interactive-hover",
  inverse: "bg-white text-ink-900 hover:bg-primary-50",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-11 px-5 text-sm",
  md: "h-12 px-6 text-base",
  lg: "h-14 px-8 text-base",
};

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

/** Shared by Button and ButtonLink so a link can look exactly like a button. */
export function buttonStyles({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cn(base, variants[variant], sizes[size], fullWidth && "w-full", className);
}

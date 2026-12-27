import { cn } from "@/lib/cn";

/** Five-petal bloom. "Addis Ababa" means "new flower" in Amharic. */
const petals = [
  { rotate: 0, fill: "fill-primary-600" },
  { rotate: 72, fill: "fill-accent-400" },
  { rotate: 144, fill: "fill-secondary-500" },
  { rotate: 216, fill: "fill-primary-400" },
  { rotate: 288, fill: "fill-accent-500" },
] as const;

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={cn("shrink-0", className)}>
      {petals.map((petal) => (
        <ellipse
          key={petal.rotate}
          cx="16"
          cy="9"
          rx="4.4"
          ry="6.6"
          transform={`rotate(${petal.rotate} 16 16)`}
          className={petal.fill}
        />
      ))}
      <circle cx="16" cy="16" r="2.6" fill="#fff" />
    </svg>
  );
}

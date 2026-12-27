import Link from "next/link";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { cn } from "@/lib/cn";
import { LogoMark } from "./LogoMark";

interface LogoProps {
  /** Use on dark backgrounds. */
  inverse?: boolean;
  className?: string;
}

export function Logo({ inverse = false, className }: LogoProps) {
  return (
    <Link
      href={routes.home}
      aria-label={`${siteConfig.name}, home`}
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <LogoMark className="size-9" />
      <span
        className={cn(
          "font-display text-xl font-extrabold tracking-tight",
          inverse ? "text-white" : "text-foreground",
        )}
      >
        {siteConfig.name}
      </span>
    </Link>
  );
}

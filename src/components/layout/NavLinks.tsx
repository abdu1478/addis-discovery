"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types/navigation";
import { getActiveHref } from "./active-nav";

interface NavLinksProps {
  items: readonly NavLink[];
  variant: "desktop" | "mobile";
}

/** The main links, with the current page highlighted (and announced to screen readers via aria-current). */
export function NavLinks({ items, variant }: NavLinksProps) {
  const pathname = usePathname();
  const activeHref = getActiveHref(items, pathname);
  const isDesktop = variant === "desktop";

  return (
    <ul className={isDesktop ? "flex items-center gap-1" : "flex flex-col gap-1"}>
      {items.map((item) => {
        const active = item.href === activeHref;

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "transition-colors",
                isDesktop
                  ? "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold"
                  : "flex min-h-12 items-center justify-between rounded-xl px-4 text-lg font-semibold",
                active
                  ? "bg-interactive-subtle text-interactive-hover"
                  : isDesktop
                    ? "text-foreground-muted hover:bg-interactive-subtle hover:text-interactive-hover"
                    : "text-foreground hover:bg-interactive-subtle",
              )}
            >
              {item.label}
              {!isDesktop ? <Icon name="arrow-right" size={18} className="text-foreground-muted" /> : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

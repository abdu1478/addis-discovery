"use client";

import { useId, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import type { NavLink } from "@/types/navigation";
import { NavLinks } from "./NavLinks";
import { useDisclosure } from "./use-disclosure";

interface MobileNavProps {
  items: readonly NavLink[];
  primaryAction: NavLink;
  /** Server-rendered account area: the Sign in button, or the signed-in person's card. */
  accountSlot: ReactNode;
}

/**
 * Small-screen menu: a button that discloses a panel under the header.
 * Closes on Escape, a tap outside, or any page change.
 */
export function MobileNav({ items, primaryAction, accountSlot }: MobileNavProps) {
  const { open, toggle, rootRef, triggerRef, onBlur } = useDisclosure();
  const panelId = useId();

  return (
    <div ref={rootRef} onBlur={onBlur}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        className="inline-flex size-11 items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:bg-interactive-subtle"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <Icon name={open ? "close" : "menu"} />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-border bg-background shadow-pop"
      >
        <div className="space-y-5 px-5 py-4 sm:px-8">
          <nav aria-label="Mobile">
            <NavLinks items={items} variant="mobile" />
          </nav>

          <div className="space-y-3 border-t border-border pt-5">
            {accountSlot}
            <ButtonLink href={primaryAction.href} variant="primary" fullWidth>
              {primaryAction.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}

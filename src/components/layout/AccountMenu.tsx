"use client";

import Link from "next/link";
import { useId } from "react";
import { Icon } from "@/components/ui/Icon";
import { signOut } from "@/features/auth/actions";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types/navigation";
import { useDisclosure } from "./use-disclosure";

interface AccountMenuProps {
  variant: "desktop" | "mobile";
  name: string;
  email: string | null;
  initial: string;
  links: readonly NavLink[];
}

const itemClasses =
  "flex min-h-11 w-full items-center rounded-xl px-3 text-left text-base font-semibold text-foreground transition-colors hover:bg-interactive-subtle";

function Avatar({ initial, className }: { initial: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-interactive font-bold text-white",
        className,
      )}
    >
      {initial}
    </span>
  );
}

function Identity({ name, email }: { name: string; email: string | null }) {
  return (
    <div className="min-w-0">
      <p className="truncate font-semibold text-foreground">{name}</p>
      {email && email !== name ? <p className="truncate text-sm text-foreground-muted">{email}</p> : null}
    </div>
  );
}

function AccountItems({ links }: { links: readonly NavLink[] }) {
  return (
    <ul>
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={itemClasses}>
            {link.label}
          </Link>
        </li>
      ))}
      <li>
        <form action={signOut}>
          <button type="submit" className={itemClasses}>
            Sign out
          </button>
        </form>
      </li>
    </ul>
  );
}

/** Signed-in area: a dropdown on desktop, an inline card inside the mobile menu. */
export function AccountMenu(props: AccountMenuProps) {
  return props.variant === "mobile" ? <MobileAccount {...props} /> : <DesktopAccount {...props} />;
}

function MobileAccount({ name, email, initial, links }: AccountMenuProps) {
  return (
    <section aria-label="Your account" className="rounded-2xl border border-border bg-surface p-4">
      <div className="flex items-center gap-3">
        <Avatar initial={initial} className="size-11 text-base" />
        <Identity name={name} email={email} />
      </div>
      <div className="mt-3 border-t border-border pt-2">
        <AccountItems links={links} />
      </div>
    </section>
  );
}

function DesktopAccount({ name, email, initial, links }: AccountMenuProps) {
  const { open, toggle, rootRef, triggerRef, onBlur } = useDisclosure();
  const panelId = useId();

  return (
    <div ref={rootRef} onBlur={onBlur} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-border-strong bg-surface py-1 pl-1.5 pr-3 transition-colors hover:bg-interactive-subtle"
      >
        <Avatar initial={initial} className="size-8 text-sm" />
        <span className="hidden max-w-32 truncate text-sm font-semibold text-foreground xl:inline">{name}</span>
        <span className="sr-only">Account menu</span>
        <Icon
          name="chevron-down"
          size={16}
          className={cn("text-foreground-muted transition-transform", open && "rotate-180")}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute right-0 top-full z-10 mt-2 w-72 rounded-2xl border border-border bg-surface p-2 shadow-pop"
      >
        <div className="border-b border-border px-3 pb-3 pt-2">
          <Identity name={name} email={email} />
        </div>
        <div className="pt-2">
          <AccountItems links={links} />
        </div>
      </div>
    </div>
  );
}

import type { NavLink } from "@/types/navigation";

/**
 * Which nav item matches the current page: the longest page path that prefixes the URL,
 * so /events/map highlights "Map" and not "Events". Links to a section (/#faq) never match.
 */
export function getActiveHref(items: readonly NavLink[], pathname: string): string | null {
  let active: string | null = null;

  for (const item of items) {
    if (item.href.includes("#")) continue;
    const matches = pathname === item.href || pathname.startsWith(`${item.href}/`);
    if (matches && (active === null || item.href.length > active.length)) active = item.href;
  }

  return active;
}

import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { routes } from "@/config/routes";
import { heroQuickLinks } from "../data/hero";

/** A plain GET form, so search works before any JavaScript has loaded. */
export function HeroSearch() {
  return (
    <div className="mt-9 max-w-xl">
      <form action={routes.events} method="get" role="search" className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="hero-search" className="sr-only">
            Search events in Addis Ababa
          </label>
          <Icon
            name="search"
            size={20}
            className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-foreground-muted"
          />
          <input
            id="hero-search"
            name="q"
            type="search"
            autoComplete="off"
            placeholder="Search events, venues or organizers"
            className="h-14 w-full rounded-full border border-border-strong bg-surface pl-12 pr-5 text-base text-foreground shadow-card placeholder:text-ink-500 focus:border-interactive"
          />
        </div>
        <Button type="submit" size="lg">
          Search events
        </Button>
      </form>

      <div className="mt-5">
        <p id="quick-links-label" className="mb-3 text-sm font-semibold text-foreground-muted">
          Popular searches
        </p>
        <ul aria-labelledby="quick-links-label" className="flex flex-wrap gap-2">
          {heroQuickLinks.map((link) => (
            <li key={link.href}>
              <ButtonLink href={link.href} variant="outline" size="sm">
                {link.label}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { routes } from "@/config/routes";
import { heroQuickLinks } from "../data/hero";

/** A plain GET form, so search works before any JavaScript has loaded. */
export function HeroSearch() {
    return (
        <div className="mt-6 max-w-2xl lg:mt-8">
            <form
                action={routes.events}
                method="get"
                role="search"
                className="shadow-pop flex items-center rounded-full bg-white p-1.5"
            >
                <label htmlFor="hero-search" className="sr-only">
                    Search events in Addis Ababa
                </label>
                <Icon
                    name="search"
                    size={20}
                    className="text-foreground-muted ml-4 shrink-0"
                />
                <input
                    id="hero-search"
                    name="q"
                    type="search"
                    autoComplete="off"
                    placeholder="Event, venue or area"
                    className="placeholder:text-ink-600 h-12 w-full min-w-0 rounded-full bg-transparent px-3 text-base"
                />
                <Button type="submit">Search</Button>
            </form>

            <ul
                aria-label="Quick searches"
                className="mt-3 flex flex-wrap gap-x-5"
            >
                {heroQuickLinks.map((link) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            className="decoration-ink-900/40 hover:decoration-ink-900 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

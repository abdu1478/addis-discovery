import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { routes } from "@/config/routes";
import { cn } from "@/lib/cn";
import type { Event } from "../types/event";
import EventCard from "./EventCard";

type EventExplorerProps = {
    events: Event[];
    /** The events to show, already filtered by the page. */
    filteredEvents: Event[];
    search: string;
    /** "All" or a category name. */
    category: string;
    /** Show the search box and category menu. Turn off where a search box already sits nearby. */
    showSearch?: boolean;
    showResultCount?: boolean;
    /** Heading level used by cards and the empty state. Use "h3" under a section heading. */
    cardHeadingLevel?: "h2" | "h3";
};

const ALL = "All";

const fieldClasses =
    "h-12 w-full rounded-full border border-border-strong bg-surface px-5 text-base text-foreground placeholder:text-ink-500 focus:border-interactive";

function buildEventsHref(search: string, category: string): string {
    const params = new URLSearchParams();
    const trimmed = search.trim();

    if (trimmed) params.set("q", trimmed);
    if (category !== ALL) params.set("category", category);

    const query = params.toString();
    return query ? `${routes.events}?${query}` : routes.events;
}

/**
 * Search, category filters and a grid of event cards.
 * A server component: the form and the category links are plain HTML, so filtering works without JavaScript.
 */
export default function EventExplorer({
    events,
    filteredEvents,
    search,
    category,
    showSearch = true,
    showResultCount = true,
    cardHeadingLevel = "h2",
}: EventExplorerProps) {
    const categories = [
        ALL,
        ...new Set(Array.from(events).map((event) => event.category)),
    ];
    const EmptyHeading = cardHeadingLevel;
    const count = filteredEvents.length;

    return (
        <div>
            {showSearch ? (
                <form
                    method="get"
                    action={routes.events}
                    role="search"
                    className="mb-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_14rem_auto]"
                >
                    <div>
                        <label htmlFor="event-search" className="sr-only">
                            Search events, venues or areas
                        </label>
                        <input
                            id="event-search"
                            type="search"
                            name="q"
                            defaultValue={search}
                            placeholder="Search events, venues or areas"
                            className={fieldClasses}
                        />
                    </div>
                    <div>
                        <label htmlFor="event-category" className="sr-only">
                            Category
                        </label>
                        <select
                            id="event-category"
                            name="category"
                            defaultValue={category}
                            className={fieldClasses}
                        >
                            {categories.map((item) => (
                                <option key={item} value={item}>
                                    {item === ALL ? "All categories" : item}
                                </option>
                            ))}
                        </select>
                    </div>
                    <Button type="submit" size="md">
                        Search
                    </Button>
                </form>
            ) : null}

            <nav aria-label="Filter events by category">
                <ul className="flex flex-wrap gap-2">
                    {categories.map((item) => {
                        const isActive = category === item;

                        return (
                            <li key={item}>
                                <Link
                                    href={buildEventsHref(search, item)}
                                    aria-current={isActive ? "true" : undefined}
                                    className={cn(
                                        "inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors",
                                        isActive
                                            ? "border-interactive bg-interactive-subtle text-interactive-hover"
                                            : "border-border-strong bg-surface text-foreground hover:border-interactive hover:bg-interactive-subtle hover:text-interactive-hover",
                                    )}
                                >
                                    {item === ALL ? "All categories" : item}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {showResultCount ? (
                <p role="status" className="text-foreground-muted mt-6 text-sm">
                    {count} {count === 1 ? "event" : "events"} found
                </p>
            ) : null}

            {count > 0 ? (
                <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredEvents.map((event) => (
                        <li key={event.id}>
                            <EventCard
                                event={event}
                                headingLevel={cardHeadingLevel}
                            />
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="rounded-card border-border-strong mt-6 border border-dashed p-10 text-center">
                    <EmptyHeading className="font-display text-lg font-bold">
                        No events found
                    </EmptyHeading>
                    <p className="text-foreground-muted mt-2 text-sm">
                        Try another search term or category.
                    </p>
                </div>
            )}
        </div>
    );
}

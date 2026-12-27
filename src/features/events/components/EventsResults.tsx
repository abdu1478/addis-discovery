import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Button } from "@/components/ui/Button";
import { routes } from "@/config/routes";
import { neighborhoods } from "@/features/landing/data/neighborhoods";
import { cn } from "@/lib/cn";
import { eventCategories } from "../data/categories";
import {
    ALL_CATEGORIES,
    filterEvents,
    filtersHref,
    paginate,
    readFilters,
    type EventSearchParams,
} from "../lib/filters";
import { getUpcomingEvents } from "../queries/get-upcoming-events";
import EventCard from "./EventCard";

const fieldClasses =
    "h-12 w-full rounded-full border border-border-strong bg-surface px-5 text-base text-foreground focus:border-interactive";

/** A form and plain links, filtered on the server, so none of this ships JavaScript. */
export default async function EventsResults({
    searchParams,
}: {
    searchParams: Promise<EventSearchParams>;
}) {
    const params = await searchParams;
    const filters = readFilters(params);
    const events = await getUpcomingEvents();
    const matches = filterEvents(events, filters, new Date());
    const { page, pageCount, items } = paginate(matches, params.page);
    const areas = [
        ...new Set([
            ...neighborhoods.map((area) => area.name),
            ...events.map((event) => event.area),
        ]),
    ];
    const isFiltered = filtersHref(filters) !== routes.events;

    return (
        <>
            <form
                // Remount when the address changes, so the fields show the current search.
                key={filtersHref(filters)}
                action={routes.events}
                method="get"
                role="search"
                className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto_auto]"
            >
                {filters.category !== ALL_CATEGORIES ? (
                    <input
                        type="hidden"
                        name="category"
                        value={filters.category}
                    />
                ) : null}
                <input
                    type="search"
                    name="q"
                    aria-label="Search events, venues or areas"
                    defaultValue={filters.q}
                    placeholder="Event, venue or area"
                    maxLength={100}
                    className={cn(
                        fieldClasses,
                        "placeholder:text-ink-600 sm:col-span-2 lg:col-span-1",
                    )}
                />
                <select
                    name="when"
                    aria-label="Day"
                    defaultValue={filters.when}
                    className={fieldClasses}
                >
                    <option value="">Any day</option>
                    <option value="today">Today</option>
                    <option value="weekend">This weekend</option>
                </select>
                <select
                    name="area"
                    aria-label="Area"
                    defaultValue={filters.area}
                    className={fieldClasses}
                >
                    <option value="">All areas</option>
                    {areas.map((area) => (
                        <option key={area}>{area}</option>
                    ))}
                </select>
                <select
                    name="price"
                    aria-label="Price"
                    defaultValue={filters.price}
                    className={fieldClasses}
                >
                    <option value="">Any price</option>
                    <option value="free">Free</option>
                </select>
                <Button type="submit">Search</Button>
            </form>

            <nav aria-label="Filter events by category" className="mt-6">
                <ul className="flex flex-wrap gap-x-6">
                    {[
                        ALL_CATEGORIES,
                        ...eventCategories.map((category) => category.name),
                    ].map((name) => {
                        const isActive = filters.category === name;
                        return (
                            <li key={name}>
                                <Link
                                    href={filtersHref({
                                        ...filters,
                                        category: name,
                                    })}
                                    aria-current={isActive ? "true" : undefined}
                                    className={cn(
                                        "inline-flex min-h-11 items-center border-b-3 font-semibold transition-colors",
                                        isActive
                                            ? "border-interactive text-interactive"
                                            : "text-foreground-muted hover:text-foreground border-transparent",
                                    )}
                                >
                                    {name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <p role="status" className="text-foreground-muted mt-6">
                {matches.length} {matches.length === 1 ? "event" : "events"}{" "}
                found
            </p>

            {matches.length > 0 ? (
                <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((event, index) => (
                        <li key={event.id}>
                            <EventCard event={event} preload={index === 0} />
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="bg-surface-muted mt-6 rounded-xl p-10">
                    <h2 className="font-poster text-4xl">
                        Nothing matches that search
                    </h2>
                    <p className="text-foreground-muted mt-3 mb-6">
                        Try another day, area or category.
                    </p>
                    {isFiltered ? (
                        <ButtonLink href={routes.events}>
                            Show all events
                        </ButtonLink>
                    ) : null}
                </div>
            )}

            {pageCount > 1 ? (
                <nav
                    aria-label="Pages"
                    className="mt-10 flex flex-wrap items-center gap-4"
                >
                    {page > 1 ? (
                        <ButtonLink href={filtersHref(filters, page - 1)}>
                            Earlier events
                        </ButtonLink>
                    ) : null}
                    {page < pageCount ? (
                        <ButtonLink href={filtersHref(filters, page + 1)}>
                            Later events
                        </ButtonLink>
                    ) : null}
                    <p className="text-foreground-muted">
                        Page {page} of {pageCount}
                    </p>
                </nav>
            ) : null}
        </>
    );
}

import { routes } from "@/config/routes";
import { addisDay } from "@/lib/formatDate";
import type { Event } from "../types/event";

export const ALL_CATEGORIES = "All";

/** The search, exactly as it stands in the address bar. */
export interface EventFilters {
    q: string;
    category: string;
    area: string;
    when: string;
    price: string;
}

export type EventSearchParams = Partial<
    Record<keyof EventFilters | "page", string | string[]>
>;

const PAGE_SIZE = 24;

/** One page of a list. A page number that does not exist gives the nearest one that does. */
export function paginate<T>(
    items: T[],
    requested: string | string[] | undefined,
) {
    const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    const page = Math.min(
        Math.max(1, Math.trunc(Number(requested)) || 1),
        pageCount,
    );
    return {
        page,
        pageCount,
        items: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    };
}

export function readFilters(params: EventSearchParams): EventFilters {
    const read = (key: keyof EventFilters): string => {
        const value = params[key];
        return ((Array.isArray(value) ? value[0] : value) ?? "")
            .trim()
            .slice(0, 100);
    };
    return {
        q: read("q"),
        category: read("category") || ALL_CATEGORIES,
        area: read("area"),
        when: read("when"),
        price: read("price"),
    };
}

export function filtersHref(filters: EventFilters, page = 1): string {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(filters))
        if (value && value !== ALL_CATEGORIES) params.set(key, value);
    if (page > 1) params.set("page", String(page));
    const query = params.toString();
    return query ? `${routes.events}?${query}` : routes.events;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** First and last day of "today" or "weekend" (Saturday and Sunday, this one or the next). */
function dayRange(when: string, now: Date): [string, string] | null {
    if (when === "today") return [addisDay(now), addisDay(now)];
    if (when !== "weekend") return null;

    const weekday = new Date(`${addisDay(now)}T00:00:00Z`).getUTCDay();
    const toSaturday = weekday === 0 ? -1 : 6 - weekday;
    const saturday = now.getTime() + toSaturday * DAY_MS;
    return [
        addisDay(new Date(saturday)),
        addisDay(new Date(saturday + DAY_MS)),
    ];
}

export function filterEvents(
    events: Event[],
    filters: EventFilters,
    now: Date,
): Event[] {
    const needle = filters.q.toLowerCase();
    const area = filters.area.toLowerCase();
    const range = dayRange(filters.when, now);

    return events.filter((event) => {
        const first = addisDay(new Date(event.startDate));
        const last = addisDay(new Date(event.endDate ?? event.startDate));

        return (
            (filters.category === ALL_CATEGORIES ||
                event.category === filters.category) &&
            (!area || event.area.toLowerCase() === area) &&
            (filters.price !== "free" || event.priceLabel === "Free") &&
            (!range || (first <= range[1] && last >= range[0])) &&
            (!needle ||
                [event.title, event.venue, event.area, event.category].some(
                    (value) => value.toLowerCase().includes(needle),
                ))
        );
    });
}

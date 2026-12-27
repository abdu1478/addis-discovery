import { getUpcomingEvents } from "../queries/get-upcoming-events";
import EventExplorer from "./EventExplorer";
import { EventsUnavailable } from "./EventsUnavailable";

type EventsResultsProps = {
    searchParams: Promise<{ q?: string; category?: string }>;
};

export default async function EventsResults({
    searchParams,
}: EventsResultsProps) {
    const { q = "", category = "All" } = await searchParams;
    const events = await getUpcomingEvents();
    if (!events) return <EventsUnavailable />;

    const needle = q.trim().toLowerCase();
    const filteredEvents = events.filter((event) => {
        const matchesCategory =
            category === "All" || event.category === category;
        const matchesSearch =
            !needle ||
            [event.title, event.venue, event.area, event.category].some(
                (value) => value.toLowerCase().includes(needle),
            );
        return matchesCategory && matchesSearch;
    });

    return (
        <EventExplorer
            events={events}
            filteredEvents={filteredEvents}
            search={q}
            category={category}
        />
    );
}

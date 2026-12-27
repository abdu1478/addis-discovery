import { getFeaturedEvents } from "../queries/get-featured-events";
import EventCard from "./EventCard";

export async function RelatedEvents({
    category,
    excludeId,
}: {
    category: string;
    excludeId: string;
}) {
    const events = await getFeaturedEvents(100);
    const related = events
        .filter((e) => e.category === category && e.id !== excludeId)
        .slice(0, 3);
    if (related.length === 0) return null;

    return (
        <section aria-labelledby="related-heading" className="mt-12">
            <h2
                id="related-heading"
                className="font-display text-2xl font-bold"
            >
                More like this
            </h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((e) => (
                    <li key={e.id}>
                        <EventCard event={e} headingLevel="h3" />
                    </li>
                ))}
            </ul>
        </section>
    );
}

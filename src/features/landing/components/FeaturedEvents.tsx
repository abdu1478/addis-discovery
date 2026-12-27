import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { sectionIds } from "@/config/navigation";
import { routes } from "@/config/routes";
import EventCard from "@/features/events/components/EventCard";
import { EventCardSkeleton } from "@/features/events/components/EventCardSkeleton";
import { getUpcomingEvents } from "@/features/events/queries/get-upcoming-events";
import { headingId } from "@/lib/ids";
import { EventRail } from "./EventRail";

const posterClasses =
    "relative w-[78vw] max-w-80 shrink-0 origin-top before:absolute before:-top-6 before:left-1/2 before:z-10 before:h-9 before:w-3 before:-translate-x-1/2 before:rounded-sm before:bg-accent-400";

const heading = (
    <div className="flex flex-wrap items-end justify-between gap-6">
        <h2
            id={headingId(sectionIds.events)}
            className="font-poster text-heading"
        >
            Coming up in Addis Ababa
        </h2>
        <ButtonLink href={routes.events} variant="accent">
            Browse all events
        </ButtonLink>
    </div>
);

export function FeaturedEvents() {
    return (
        <section
            id={sectionIds.events}
            aria-labelledby={headingId(sectionIds.events)}
            className="bg-ink-950 text-white"
        >
            <Suspense
                fallback={
                    <EventRail heading={heading}>
                        {[0, 1, 2, 3].map((i) => (
                            <li key={i} className={posterClasses}>
                                <EventCardSkeleton />
                            </li>
                        ))}
                    </EventRail>
                }
            >
                <UpcomingEvents />
            </Suspense>
        </section>
    );
}

async function UpcomingEvents() {
    const events = (await getUpcomingEvents()).slice(0, 8);

    return (
        <EventRail heading={heading}>
            {events.length === 0 ? (
                <li className="text-lg">
                    No events are listed yet. New ones appear here first.
                </li>
            ) : (
                events.map((event) => (
                    <li key={event.id} data-poster className={posterClasses}>
                        <EventCard event={event} headingLevel="h3" />
                    </li>
                ))
            )}
        </EventRail>
    );
}

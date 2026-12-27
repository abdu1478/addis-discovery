import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionIds } from "@/config/navigation";
import { routes } from "@/config/routes";
import EventExplorer from "@/features/events/components/EventExplorer";
import { EventsGridSkeleton } from "@/features/events/components/EventCardSkeleton";
import { EventsUnavailable } from "@/features/events/components/EventsUnavailable";
import { getUpcomingEvents } from "@/features/events/queries/get-upcoming-events";

/** Reuses the same EventExplorer and EventCard as the events page, so both always look and behave alike. */
export function FeaturedEvents() {
    return (
        <Section id={sectionIds.events} tone="base">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeading
                    sectionId={sectionIds.events}
                    title="Coming up in Addis Ababa"
                    description="The next events across the city, soonest first."
                />
                <ButtonLink
                    href={routes.events}
                    variant="outline"
                    className="self-start sm:self-auto"
                >
                    Browse all events
                </ButtonLink>
            </div>

            <div className="mt-10">
                <Suspense fallback={<EventsGridSkeleton />}>
                    <UpcomingEvents />
                </Suspense>
            </div>
        </Section>
    );
}

async function UpcomingEvents() {
    const events = (await getUpcomingEvents())?.slice(0, 6);
    if (!events) return <EventsUnavailable />;

    return (
        <EventExplorer
            events={events}
            filteredEvents={events}
            search=""
            category="All"
            showSearch={false}
            showResultCount={false}
            cardHeadingLevel="h3"
        />
    );
}

import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionIds } from "@/config/navigation";
import { routes } from "@/config/routes";
import EventExplorer from "@/features/events/components/EventExplorer";
import type { Event } from "@/features/events/types/event";

interface FeaturedEventsProps {
    events: Event[];
}

/** Reuses the same EventExplorer and EventCard as the events page, so both always look and behave alike. */
export function FeaturedEvents({ events }: FeaturedEventsProps) {
    return (
        <Section id={sectionIds.events} tone="base">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeading
                    sectionId={sectionIds.events}
                    title="Happening this week in Addis Ababa"
                    description="Sample listings that show how events will look. Real events appear here when we launch."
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
                <EventExplorer
                    events={events}
                    filteredEvents={events}
                    search=""
                    category="All"
                    showSearch={false}
                    showResultCount={false}
                    cardHeadingLevel="h3"
                />
            </div>
        </Section>
    );
}

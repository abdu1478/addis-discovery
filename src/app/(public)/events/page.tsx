import { Suspense } from "react";
import { EventsGridSkeleton } from "@/features/events/components/EventCardSkeleton";
import type { EventSearchParams } from "@/features/events/lib/filters";
import EventsResults from "@/features/events/components/EventsResults";
import type { Metadata } from "next";
import { routes } from "@/config/routes";
import { buildPageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/skeleton";

// Filtered and searched addresses (/events?area=Bole) all point search engines to this one.
export const metadata: Metadata = buildPageMetadata({
    title: "Upcoming events in Addis Ababa",
    description:
        "Concerts, markets, exhibitions, meetups and more coming up in Addis Ababa. Filter by day, area, category and price.",
    path: routes.events,
});

type Props = {
    searchParams: Promise<EventSearchParams>;
};

export default function EventsPage({ searchParams }: Props) {
    return (
        <Container className="pt-14 pb-20 lg:pt-20">
            <h1 className="font-poster text-heading mb-8">
                Events in Addis Ababa
            </h1>
            <Suspense fallback={<EventsLoading />}>
                <EventsResults searchParams={searchParams} />
            </Suspense>
        </Container>
    );
}

function EventsLoading() {
    return (
        <>
            <Skeleton className="h-12 w-full rounded-full" />
            <EventsGridSkeleton />
        </>
    );
}

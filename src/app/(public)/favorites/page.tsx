import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { routes } from "@/config/routes";
import { withNext } from "@/features/auth/lib/redirect";
import EventCard from "@/features/events/components/EventCard";
import { EventsGridSkeleton } from "@/features/events/components/EventCardSkeleton";
import { getFavoriteEvents } from "@/features/events/queries/get-favorites";
import { buildPageMetadata } from "@/lib/metadata";
import { getCurrentUser } from "@/lib/supabase/get-user";

export const metadata: Metadata = buildPageMetadata({
    title: "Saved events",
    description: "The events you have saved on Addis Discovery.",
    path: routes.favorites,
    noIndex: true,
});

export default function FavoritesPage() {
    return (
        <Container className="py-12">
            <h1 className="font-display text-heading font-bold">
                Saved events
            </h1>
            <Suspense fallback={<EventsGridSkeleton count={3} />}>
                <SavedEvents />
            </Suspense>
        </Container>
    );
}

async function SavedEvents() {
    if (!(await getCurrentUser()))
        redirect(withNext(routes.signIn, routes.favorites));

    const events = await getFavoriteEvents();

    if (events.length === 0) {
        return (
            <div className="rounded-card border-border-strong mt-6 border border-dashed p-10 text-center">
                <h2 className="font-display text-lg font-bold">
                    Nothing saved yet
                </h2>
                <p className="text-foreground-muted mt-2 mb-6 text-sm">
                    Tap the bookmark on an event to keep it here.
                </p>
                <ButtonLink href={routes.events}>Browse events</ButtonLink>
            </div>
        );
    }

    return (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
                <li key={event.id}>
                    <EventCard event={event} />
                </li>
            ))}
        </ul>
    );
}

import { Suspense } from "react";
import EventsResults from "@/features/events/components/EventsResults";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/skeleton";

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "Upcoming Events in Addis Ababa | Addis Discovery",
        description:
            "Discover the best events happening in Addis Ababa. Explore concerts, festivals, workshops, and more. Stay updated with the latest happenings in the city.",
        alternates: {
            canonical: "/events",
        },
        openGraph: {
            title: "Upcoming Events in Addis Ababa | Addis Discovery",
            description:
                "Discover the best events happening in Addis Ababa. Explore concerts, festivals, workshops, and more. Stay updated with the latest happenings in the city.",
            url: "/events",
            type: "website",
        },
        keywords: [
            "events in Addis Ababa",
            "upcoming events Ethiopia",
            "Addis Ababa events",
            "Ethiopian events",
            "events near me",
        ],
    };
}

type Props = {
    searchParams: Promise<{
        q?: string;
        category?: string;
        // area?: string;
    }>;
};

export default function EventsPage({ searchParams }: Props) {
    return (
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
            <div className="mb-10">
                <p className="text-sm font-semibold tracking-widest text-emerald-700 uppercase">
                    Explore Addis Ababa
                </p>

                <h1 className="mt-3 text-3xl font-bold text-zinc-950 sm:text-4xl">
                    Discover Events
                </h1>

                <p className="mt-3 text-zinc-600">
                    Find experiences and activities happening around your city.
                </p>
            </div>

            <Suspense
                fallback={
                    <section className="py-10 text-center text-zinc-500">
                        Loading events...
                        <Skeleton className="h-[200] w-full rounded-lg bg-zinc-100" />
                    </section>
                }
            >
                <EventsResults searchParams={searchParams} />
            </Suspense>
        </section>
    );
}

import type { Event } from "@/features/events/types/event";
import { getFeaturedEvents } from "./get-featured-events";

// Swap these for your real events source (your get-events.ts) when it can look up one event.
export async function getEventBySlug(slug: string): Promise<Event | null> {
    const events = await getFeaturedEvents(100);
    return events.find((event) => event.slug === slug) ?? null;
}

export async function getEventSlugs(): Promise<string[]> {
    const events = await getFeaturedEvents(100);
    return events.map((event) => event.slug);
}

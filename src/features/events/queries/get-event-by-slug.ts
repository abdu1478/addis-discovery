import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";
import { getSampleEvents } from "../data/sample-events";
import type { Event } from "../types/event";
import { EVENT_COLUMNS, toEvent, type EventRow } from "./event-row";

async function fetchEventBySlug(slug: string): Promise<Event | null> {
    "use cache";
    cacheLife("minutes");
    cacheTag("events");

    const { data, error } = await createPublicClient()
        .from("events")
        .select(EVENT_COLUMNS)
        .eq("slug", slug)
        .maybeSingle()
        .overrideTypes<EventRow, { merge: false }>();
    if (error) throw new Error(`Could not load event: ${error.message}`);

    return data ? toEvent(data) : null;
}

/** Includes past events, so shared links and saved events keep working. */
export async function getEventBySlug(slug: string): Promise<Event | null> {
    await connection();
    try {
        return await fetchEventBySlug(slug);
    } catch (error) {
        // The lists show demo events when the database cannot be reached, so their pages must open too.
        const sample = getSampleEvents().find((event) => event.slug === slug);
        if (!sample) throw error;
        console.error("[events]", error);
        return sample;
    }
}

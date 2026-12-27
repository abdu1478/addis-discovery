import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";
import { getSampleEvents } from "../data/sample-events";
import type { Event } from "../types/event";
import { EVENT_COLUMNS, toEvent, type EventRow } from "./event-row";

async function fetchUpcomingEvents(): Promise<Event[]> {
    "use cache";
    cacheLife("minutes");
    cacheTag("events");

    const now = new Date().toISOString();
    const { data, error } = await createPublicClient()
        .from("events")
        .select(EVENT_COLUMNS)
        .or(`starts_at.gte.${now},ends_at.gte.${now}`)
        .order("starts_at")
        .limit(200)
        .overrideTypes<EventRow[], { merge: false }>();
    if (error) throw new Error(`Could not load events: ${error.message}`);

    return data.map(toEvent);
}

/** Events that have not finished yet, soonest first. Demo events when the database cannot be reached. */
export async function getUpcomingEvents(): Promise<Event[]> {
    // Load per request, not during the build, so a build never depends on the database.
    await connection();
    try {
        return await fetchUpcomingEvents();
    } catch (error) {
        console.error("[events]", error);
        return getSampleEvents();
    }
}

import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { api, ApiError } from "@/lib/api";
import { getSampleEvents } from "../data/sample-events";
import type { Event } from "../types/event";
import { PUBLIC_TIMEOUT_MS, toEvent, type EventRow } from "./event-row";

async function fetchEventBySlug(slug: string): Promise<Event | null> {
    "use cache";
    cacheLife("minutes");
    cacheTag("events");

    try {
        const row = await api<EventRow>(`/events/${encodeURIComponent(slug)}`, {
            timeoutMs: PUBLIC_TIMEOUT_MS,
        });
        return toEvent(row);
    } catch (error) {
        if (error instanceof ApiError && error.status === 404) return null;
        throw error;
    }
}

/** Includes past events, so shared links and saved events keep working. */
export async function getEventBySlug(slug: string): Promise<Event | null> {
    await connection();
    try {
        return await fetchEventBySlug(slug);
    } catch (error) {
        // The lists show demo events when the API cannot be reached, so their pages must open too.
        const sample = getSampleEvents().find((event) => event.slug === slug);
        if (!sample) throw error;
        console.error("[events]", error);
        return sample;
    }
}

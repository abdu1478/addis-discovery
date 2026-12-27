import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { api } from "@/lib/api";
import { getSampleEvents } from "../data/sample-events";
import type { Event } from "../types/event";
import { PUBLIC_TIMEOUT_MS, toEvent, type EventRow } from "./event-row";

async function fetchUpcomingEvents(): Promise<Event[]> {
    "use cache";
    cacheLife("minutes");
    cacheTag("events");

    const rows = await api<EventRow[]>("/events", {
        timeoutMs: PUBLIC_TIMEOUT_MS,
    });
    return rows.map(toEvent);
}

/** Events that have not finished yet, soonest first. Demo events when the API cannot be reached. */
export async function getUpcomingEvents(): Promise<Event[]> {
    // Load per request, not during the build, so a build never depends on the API.
    await connection();
    try {
        return await fetchUpcomingEvents();
    } catch (error) {
        console.error("[events]", error);
        return getSampleEvents();
    }
}

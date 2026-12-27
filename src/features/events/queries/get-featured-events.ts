import { buildSampleEvents } from "../data/sample-events";
import type { Event } from "../types/event";
import { cacheLife } from "next/cache";

export async function getFeaturedEvents(limit = 6): Promise<Event[]> {
    "use cache";
    cacheLife("hours");

    return buildSampleEvents(new Date()).slice(0, limit).slice(0, limit);
}

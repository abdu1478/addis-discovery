import { cache } from "react";
import { getCurrentUser } from "@/lib/supabase/get-user";
import { createClient } from "@/lib/supabase/server";
import type { Event } from "../types/event";
import { EVENT_COLUMNS, toEvent, type EventRow } from "./event-row";

/** Ids of the events the visitor has saved, or null when signed out. Runs once per request. */
export const getFavoriteIds = cache(
    async (): Promise<ReadonlySet<string> | null> => {
        if (!(await getCurrentUser())) return null;

        const supabase = await createClient();
        const { data, error } = await supabase
            .from("favorites")
            .select("event_id")
            .overrideTypes<{ event_id: string }[], { merge: false }>();
        if (error) console.error("[favorites]", error.message);

        return new Set(data?.map((row) => row.event_id));
    },
);

/** The signed-in person's saved events, soonest first. Row level security limits this to their own. */
export async function getFavoriteEvents(): Promise<Event[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("events")
        .select(`${EVENT_COLUMNS}, favorites!inner()`)
        .order("starts_at")
        .overrideTypes<EventRow[], { merge: false }>();
    if (error) throw new Error(`Could not load favorites: ${error.message}`);

    return data.map(toEvent);
}

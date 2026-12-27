import { cache } from "react";
import { apiAsUser } from "@/lib/api";
import { getCurrentUser } from "@/lib/supabase/get-user";
import type { Event } from "../types/event";
import { toEvent, type EventRow } from "./event-row";

/** Ids of the events the visitor has saved, or null when signed out. Runs once per request. */
export const getFavoriteIds = cache(
    async (): Promise<ReadonlySet<string> | null> => {
        if (!(await getCurrentUser())) return null;

        try {
            return new Set(await apiAsUser<string[]>("/favorites/ids"));
        } catch (error) {
            console.error("[favorites]", error);
            return new Set();
        }
    },
);

/** The signed-in person's saved events, soonest first. */
export async function getFavoriteEvents(): Promise<Event[]> {
    return (await apiAsUser<EventRow[]>("/favorites")).map(toEvent);
}

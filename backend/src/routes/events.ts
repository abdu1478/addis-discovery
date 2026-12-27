import type { SupabaseClient } from "@supabase/supabase-js";
import type { FastifyInstance } from "fastify";
import { toHttpError } from "../db.js";
import { HttpError } from "../errors.js";
import { EVENT_COLUMNS, EVENT_LIST_COLUMNS } from "../events.js";

/** Events that have not finished yet, soonest first. */
export async function loadUpcomingEvents(db: SupabaseClient) {
    const now = new Date().toISOString();
    const { data, error } = await db
        .from("events")
        .select(EVENT_LIST_COLUMNS)
        .or(`starts_at.gte.${now},ends_at.gte.${now}`)
        .order("starts_at")
        .limit(200);
    if (error) throw toHttpError(error);
    return data;
}

interface EventRoutesOptions {
    upcoming: { get: () => ReturnType<typeof loadUpcomingEvents> };
}

/** Public: published events only. */
export async function eventRoutes(
    app: FastifyInstance,
    { upcoming }: EventRoutesOptions,
): Promise<void> {
    app.get("/", () => upcoming.get());

    /** Includes past events, so shared links and saved events keep working. */
    app.get<{ Params: { slug: string } }>("/:slug", async (request) => {
        const { data, error } = await request.db
            .from("events")
            .select(EVENT_COLUMNS)
            .eq("slug", request.params.slug)
            .maybeSingle();
        if (error) throw toHttpError(error);
        if (!data) throw new HttpError(404, "Event not found.");
        return data;
    });
}

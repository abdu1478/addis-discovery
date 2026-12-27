import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { toHttpError, UNIQUE_VIOLATION } from "./db.js";
import { HttpError } from "./errors.js";
import { buildSlug, EVENT_COLUMNS, type EventBody } from "./events.js";

export const ADMIN_COLUMNS = `${EVENT_COLUMNS}, status` as const;

/** New events are drafts: the database sets the status. */
export async function insertEvent(db: SupabaseClient, body: EventBody) {
    const insert = (slug: string) =>
        db
            .from("events")
            .insert({ ...body, slug })
            .select(ADMIN_COLUMNS)
            .single();

    const slug = buildSlug(body.title, body.starts_at);
    let { data, error } = await insert(slug);
    if (error?.code === UNIQUE_VIOLATION) {
        ({ data, error } = await insert(`${slug}-${randomUUID().slice(0, 4)}`));
    }
    if (error) throw toHttpError(error);
    if (!data) throw new Error("The database returned no event.");
    return data;
}

export async function updateEvent(
    db: SupabaseClient,
    id: string,
    columns: Record<string, unknown>,
) {
    const { data, error } = await db
        .from("events")
        .update(columns)
        .eq("id", id)
        .select(ADMIN_COLUMNS)
        .maybeSingle();
    if (error) throw toHttpError(error);
    if (!data) throw new HttpError(404, "Event not found.");
    return data;
}

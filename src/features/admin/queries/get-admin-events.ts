import { createClient } from "@/lib/supabase/server";
import {
    EVENT_COLUMNS,
    type EventRow,
} from "@/features/events/queries/event-row";

export type EventStatus = "draft" | "published";
export type AdminEvent = EventRow & { status: EventStatus };

const COLUMNS = `${EVENT_COLUMNS}, status` as const;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Every event, drafts included, latest date first. */
export async function getAdminEvents(): Promise<AdminEvent[]> {
    const { data, error } = await (
        await createClient()
    )
        .from("events")
        .select(COLUMNS)
        .order("starts_at", { ascending: false })
        .overrideTypes<AdminEvent[], { merge: false }>();
    if (error) throw new Error(`Could not load events: ${error.message}`);

    return data;
}

export async function getAdminEvent(id: string): Promise<AdminEvent | null> {
    if (!UUID.test(id)) return null;

    const { data, error } = await (
        await createClient()
    )
        .from("events")
        .select(COLUMNS)
        .eq("id", id)
        .maybeSingle()
        .overrideTypes<AdminEvent, { merge: false }>();
    if (error) throw new Error(`Could not load event: ${error.message}`);

    return data;
}

"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { routes } from "@/config/routes";
import { createClient } from "@/lib/supabase/server";
import { buildSlug, parseEventForm, type EventErrors } from "./lib/event-form";
import { requireAdmin } from "./lib/require-admin";
import type { EventStatus } from "./queries/get-admin-events";

export interface SaveEventState {
    message?: string;
    errors?: EventErrors;
}

const UNIQUE_VIOLATION = "23505";
const SAVE_ERROR = "The event was not saved. Please try again.";

/** Adds an event as a draft, or changes an existing one without touching its status or link. */
export async function saveEvent(
    id: string | null,
    _previous: SaveEventState,
    formData: FormData,
): Promise<SaveEventState> {
    await requireAdmin();

    const form = parseEventForm(formData);
    if (!form.ok)
        return { message: "Check the marked fields.", errors: form.errors };

    const events = (await createClient()).from("events");
    const { columns } = form;

    if (id) {
        const { data, error } = await events
            .update(columns)
            .eq("id", id)
            .select("id");
        if (error || data.length === 0) {
            console.error("[admin] update", error?.code, error?.message);
            return { message: SAVE_ERROR };
        }
    } else {
        const slug = buildSlug(columns.title, columns.starts_at);
        let { error } = await events.insert({ ...columns, slug });
        if (error?.code === UNIQUE_VIOLATION) {
            const suffix = crypto.randomUUID().slice(0, 4);
            ({ error } = await events.insert({
                ...columns,
                slug: `${slug}-${suffix}`,
            }));
        }
        if (error) {
            console.error("[admin] insert", error.code, error.message);
            return { message: SAVE_ERROR };
        }
    }

    updateTag("events");
    redirect(routes.admin);
}

/** Approves an event, or takes it off the site. Returns an error message, or null when it worked. */
export async function setEventStatus(
    id: string,
    status: EventStatus,
): Promise<string | null> {
    await requireAdmin();
    // The type is not checked at run time, and anyone can call an action with other values.
    if (status !== "draft" && status !== "published") return SAVE_ERROR;

    const { data, error } = await (
        await createClient()
    )
        .from("events")
        .update({ status })
        .eq("id", id)
        .select("id");
    if (error || data.length === 0) {
        console.error("[admin] status", error?.code, error?.message);
        return "That did not work. Please try again.";
    }

    updateTag("events");
    return null;
}

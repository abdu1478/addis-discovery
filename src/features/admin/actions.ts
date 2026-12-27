"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { routes } from "@/config/routes";
import { apiAsUser } from "@/lib/api";
import { parseEventForm, type EventErrors } from "./lib/event-form";
import { requireAdmin } from "./lib/require-admin";
import type { EventStatus } from "./queries/get-admin-events";

export interface SaveEventState {
    message?: string;
    errors?: EventErrors;
}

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

    try {
        await apiAsUser(
            id ? `/admin/events/${encodeURIComponent(id)}` : "/admin/events",
            { method: id ? "PATCH" : "POST", body: form.columns },
        );
    } catch (error) {
        console.error("[admin]", error);
        return { message: "The event was not saved. Please try again." };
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

    try {
        await apiAsUser(`/admin/events/${encodeURIComponent(id)}/status`, {
            method: "PUT",
            body: { status },
        });
    } catch (error) {
        console.error("[admin]", error);
        return "That did not work. Please try again.";
    }

    updateTag("events");
    return null;
}

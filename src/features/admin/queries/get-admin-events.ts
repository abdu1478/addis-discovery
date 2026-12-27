import type { EventRow } from "@/features/events/queries/event-row";
import { apiAsUser, ApiError } from "@/lib/api";

export type EventStatus = "draft" | "published";
export type AdminEvent = EventRow & { status: EventStatus };

/** Every event, drafts included, latest date first. */
export function getAdminEvents(): Promise<AdminEvent[]> {
    return apiAsUser<AdminEvent[]>("/admin/events");
}

export async function getAdminEvent(id: string): Promise<AdminEvent | null> {
    try {
        return await apiAsUser<AdminEvent>(
            `/admin/events/${encodeURIComponent(id)}`,
        );
    } catch (error) {
        // 400: the address does not hold a valid id.
        if (error instanceof ApiError && [400, 404].includes(error.status))
            return null;
        throw error;
    }
}

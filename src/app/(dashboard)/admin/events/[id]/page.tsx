import { notFound } from "next/navigation";
import { EventForm } from "@/features/admin/components/EventForm";
import { toFormValues } from "@/features/admin/lib/event-form";
import { requireAdmin } from "@/features/admin/lib/require-admin";
import { getAdminEvent } from "@/features/admin/queries/get-admin-events";

type Props = { params: Promise<{ id: string }> };

export default async function EditEventPage({ params }: Props) {
    await requireAdmin();
    const event = await getAdminEvent((await params).id);
    if (!event) notFound();

    return (
        <>
            <h1 className="font-display text-heading font-bold">Edit event</h1>
            {event.status === "published" ? (
                <p className="text-foreground-muted mt-3">
                    This event is public. Changes show on the site when you
                    save.
                </p>
            ) : null}
            <EventForm id={event.id} values={toFormValues(event)} />
        </>
    );
}

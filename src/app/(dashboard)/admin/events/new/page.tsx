import { EventForm } from "@/features/admin/components/EventForm";
import { toFormValues } from "@/features/admin/lib/event-form";
import { requireAdmin } from "@/features/admin/lib/require-admin";

export default async function NewEventPage() {
    await requireAdmin();

    return (
        <>
            <h1 className="font-display text-heading font-bold">Add event</h1>
            <p className="text-foreground-muted mt-3">
                It stays private until you approve it.
            </p>
            <EventForm id={null} values={toFormValues()} />
        </>
    );
}

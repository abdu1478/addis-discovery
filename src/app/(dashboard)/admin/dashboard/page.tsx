import { ButtonLink } from "@/components/ui/ButtonLink";
import { routes } from "@/config/routes";
import { AdminEventList } from "@/features/admin/components/AdminEventList";
import { requireAdmin } from "@/features/admin/lib/require-admin";
import { getAdminEvents } from "@/features/admin/queries/get-admin-events";

export default async function AdminDashboardPage() {
    await requireAdmin();
    const events = await getAdminEvents();

    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-display text-heading font-bold">Events</h1>
                <ButtonLink href={routes.adminNewEvent}>Add event</ButtonLink>
            </div>
            <AdminEventList
                heading="Waiting for approval"
                emptyText="Nothing is waiting. New events appear here first."
                events={events.filter((event) => event.status === "draft")}
            />
            <AdminEventList
                heading="Published"
                emptyText="Nothing is public yet."
                events={events.filter((event) => event.status === "published")}
            />
        </>
    );
}

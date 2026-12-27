import { Skeleton } from "@/components/ui/skeleton";
import { EventsGridSkeleton } from "@/features/events/components/EventCardSkeleton";

export default function Loading() {
    return (
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
            <div className="mb-10 space-y-3">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-10 w-64" />
                <Skeleton className="h-5 w-full max-w-md" />
            </div>
            <Skeleton className="h-12 w-full rounded-full" />
            <EventsGridSkeleton />
        </section>
    );
}

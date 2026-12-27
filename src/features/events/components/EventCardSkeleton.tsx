import { Skeleton } from "@/components/ui/skeleton";

export function EventCardSkeleton() {
    return (
        <div className="bg-surface-muted flex h-full flex-col overflow-hidden rounded-xl">
            <Skeleton className="bg-ink-200 aspect-8/5 w-full rounded-none" />
            <div className="p-5">
                <Skeleton className="bg-ink-200 h-13 w-28" />
                <Skeleton className="bg-ink-200 mt-6 h-7 w-4/5" />
                <Skeleton className="bg-ink-200 mt-2 h-7 w-3/5" />
                <Skeleton className="bg-ink-200 mt-4 h-5 w-1/2" />
                <Skeleton className="bg-ink-200 mt-6 h-11 w-20" />
            </div>
        </div>
    );
}

export function EventsGridSkeleton({ count = 6 }: { count?: number }) {
    return (
        <div role="status" className="mt-6">
            <span className="sr-only">Loading events…</span>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: count }, (_, i) => (
                    <li key={i}>
                        <EventCardSkeleton />
                    </li>
                ))}
            </ul>
        </div>
    );
}

import { Skeleton } from "@/components/ui/skeleton";

export function EventCardSkeleton() {
    return (
        <div className="rounded-card bg-surface shadow-card flex h-full flex-col overflow-hidden">
            <Skeleton className="aspect-8/5 w-full rounded-none" />
            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between">
                    <Skeleton className="h-7 w-28 rounded-full" />
                    <Skeleton className="size-11 rounded-full" />
                </div>
                <Skeleton className="mt-4 h-6 w-4/5" />
                <Skeleton className="mt-2 h-6 w-3/5" />
                <div className="mt-4 mb-5 space-y-2.5">
                    <Skeleton className="h-5 w-2/3" />
                    <Skeleton className="h-5 w-1/2" />
                </div>
                <div className="border-border mt-auto border-t pt-4">
                    <Skeleton className="h-5 w-20" />
                </div>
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

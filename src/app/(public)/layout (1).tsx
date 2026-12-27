import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <Container className="py-8 lg:py-12">
            <div role="status">
                <span className="sr-only">Loading event…</span>
                <Skeleton className="mb-6 h-4 w-56" />
                <Skeleton className="h-7 w-28 rounded-full" />
                <Skeleton className="mt-4 h-12 w-full max-w-2xl" />
                <Skeleton className="mt-3 h-6 w-72" />

                <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
                    <div className="space-y-6">
                        <Skeleton className="rounded-panel aspect-8/5 w-full" />
                        <Skeleton className="h-7 w-48" />
                        <Skeleton className="h-4 w-full max-w-prose" />
                        <Skeleton className="h-4 w-5/6 max-w-prose" />
                        <Skeleton className="rounded-panel h-64 w-full" />
                    </div>
                    <Skeleton className="rounded-card h-72 w-full" />
                </div>
            </div>
        </Container>
    );
}

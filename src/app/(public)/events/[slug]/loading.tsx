import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <div role="status">
            <span className="sr-only">Loading event…</span>
            <div className="bg-ink-200 -mt-19 h-105" />
            <Container className="pb-16">
                <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
                    <Skeleton className="aspect-8/5 w-full rounded-xl" />
                    <Skeleton className="h-72 w-full rounded-xl" />
                </div>
            </Container>
        </div>
    );
}

import { Skeleton } from "@/components/ui/skeleton";

/** Shown while the page reads its search params, so the card never jumps. */
export function AuthFormSkeleton() {
  return (
    <div role="status" className="space-y-5">
      <span className="sr-only">Loading form…</span>
      <Skeleton className="h-12 w-full rounded-full" />
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-12 w-full rounded-xl" />
      <Skeleton className="h-12 w-full rounded-xl" />
      <Skeleton className="h-12 w-full rounded-full" />
    </div>
  );
}

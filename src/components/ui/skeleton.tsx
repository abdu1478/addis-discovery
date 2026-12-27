import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                "bg-surface-muted animate-pulse rounded-md motion-reduce:animate-none",
                className,
            )}
            {...props}
        />
    );
}

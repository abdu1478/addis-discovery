"use client";

import { useRouter } from "next/navigation";
import { useOptimistic, useState, useTransition } from "react";
import { Icon } from "@/components/ui/Icon";
import { routes } from "@/config/routes";
import { withNext } from "@/features/auth/lib/redirect";
import { cn } from "@/lib/cn";
import { setFavorite } from "../actions";

interface FavoriteToggleProps {
    eventId: string;
    eventTitle: string;
    isSignedIn: boolean;
    isFavorite: boolean;
}

export function FavoriteToggle({
    eventId,
    eventTitle,
    isSignedIn,
    isFavorite,
}: FavoriteToggleProps) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [saved, setSaved] = useOptimistic(isFavorite);
    const [failed, setFailed] = useState(false);

    function goToSignIn() {
        const { pathname, search } = window.location;
        router.push(withNext(routes.signIn, `${pathname}${search}`));
    }

    function toggle() {
        if (!isSignedIn) return goToSignIn();
        if (isPending) return;

        setFailed(false);
        startTransition(async () => {
            setSaved(!saved);
            // A rejected call (for example, no connection) counts as a failed save.
            const result = await setFavorite(eventId, !saved).catch(
                () => "error" as const,
            );
            if (result === "signed-out") goToSignIn();
            if (result === "error") startTransition(() => setFailed(true));
        });
    }

    return (
        <span className="relative z-10 inline-flex shrink-0 items-center gap-2">
            <span role="status" className="text-foreground-muted text-xs">
                {failed ? "Not saved. Try again." : null}
            </span>
            <button
                type="button"
                onClick={toggle}
                // The label stays the same and aria-pressed carries the state, so screen readers announce "Save X, pressed".
                aria-label={`Save ${eventTitle}`}
                aria-pressed={saved}
                className={cn(
                    "inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors",
                    saved
                        ? "bg-interactive-subtle text-interactive"
                        : "text-foreground-muted hover:bg-interactive-subtle hover:text-interactive-hover",
                )}
            >
                <Icon
                    name="bookmark"
                    size={22}
                    className={saved ? "fill-current" : undefined}
                />
            </button>
        </span>
    );
}

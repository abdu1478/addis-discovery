"use client";

import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { useFavorite } from "../hooks/use-favorite";

interface FavoriteButtonProps {
  eventId: string;
  eventTitle: string;
}

export default function FavoriteButton({ eventId, eventTitle }: FavoriteButtonProps) {
  const { isFavorite, toggle } = useFavorite(eventId);

  return (
    <button
      type="button"
      onClick={toggle}
      // The label stays the same and aria-pressed carries the state, so screen readers announce "Save X, pressed".
      aria-label={`Save ${eventTitle}`}
      aria-pressed={isFavorite}
      className={cn(
        "relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors",
        isFavorite
          ? "bg-interactive-subtle text-interactive"
          : "text-foreground-muted hover:bg-interactive-subtle hover:text-interactive-hover",
      )}
    >
      <Icon name="bookmark" size={22} className={isFavorite ? "fill-current" : undefined} />
    </button>
  );
}

import { Suspense } from "react";
import { getFavoriteIds } from "../queries/get-favorites";
import { FavoriteToggle } from "./FavoriteToggle";

interface FavoriteButtonProps {
    eventId: string;
    eventTitle: string;
}

/** Reads the session, so it streams in after the rest of the card. */
export default function FavoriteButton(props: FavoriteButtonProps) {
    return (
        <Suspense
            fallback={<span aria-hidden="true" className="size-11 shrink-0" />}
        >
            <SavedState {...props} />
        </Suspense>
    );
}

async function SavedState({ eventId, eventTitle }: FavoriteButtonProps) {
    const favoriteIds = await getFavoriteIds();

    return (
        <FavoriteToggle
            eventId={eventId}
            eventTitle={eventTitle}
            isSignedIn={favoriteIds !== null}
            isFavorite={favoriteIds?.has(eventId) ?? false}
        />
    );
}

"use client";

import { useSyncExternalStore } from "react";
import {
    getServerFavoritesSnapshot,
    parseFavoriteIds,
    readFavoritesSnapshot,
    subscribeToFavorites,
    toggleFavorite,
} from "../lib/favorites";

export function useFavorite(eventId: string) {
    const raw = useSyncExternalStore(
        subscribeToFavorites,
        readFavoritesSnapshot,
        getServerFavoritesSnapshot,
    );
    const isFavorite = parseFavoriteIds(raw).includes(eventId);

    return { isFavorite, toggle: () => toggleFavorite(eventId) };
}

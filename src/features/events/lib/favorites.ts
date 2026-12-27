const STORAGE_KEY = "addis-discovery:favorites";
const listeners = new Set<() => void>();

/**
 * Saved events are kept in this browser only for now.
 * When accounts exist, replace these functions with calls to your server and the UI stays the same.
 */
export function parseFavoriteIds(raw: string): string[] {
  if (!raw) return [];

  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function readFavoritesSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

/** What the server (and the first client render) sees: nothing saved. Keeps hydration consistent. */
export function getServerFavoritesSnapshot(): string {
  return "";
}

export function subscribeToFavorites(onChange: () => void): () => void {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);

  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function toggleFavorite(eventId: string): void {
  const current = parseFavoriteIds(readFavoritesSnapshot());
  const next = current.includes(eventId)
    ? current.filter((id) => id !== eventId)
    : [...current, eventId];

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    return;
  }

  listeners.forEach((listener) => listener());
}

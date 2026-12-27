import { eventCategories } from "../data/categories";
import type { EventCategory } from "../types/category";

/**
 * Finds a category by its display name, ignoring case.
 * Returns undefined for names we do not know, so events with new categories still render.
 */
export function findCategoryByName(name: string): EventCategory | undefined {
    const wanted = name.trim().toLowerCase();
    return eventCategories.find(
        (category) => category.name.toLowerCase() === wanted,
    );
}

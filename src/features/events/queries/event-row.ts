import { eventCategories } from "../data/categories";
import type { Event } from "../types/event";

export const EVENT_COLUMNS =
    "id, slug, title, description, category, area, venue, address, lat, lng, starts_at, ends_at, price_etb, image_src, image_alt, image_width, image_height, is_sample";

/** A row of the `events` table (see database/migration). */
export interface EventRow {
    id: string;
    slug: string;
    title: string;
    description: string | null;
    category: string;
    area: string;
    venue: string;
    address: string | null;
    lat: number | null;
    lng: number | null;
    starts_at: string;
    ends_at: string | null;
    price_etb: number;
    image_src: string | null;
    image_alt: string | null;
    image_width: number | null;
    image_height: number | null;
    is_sample: boolean;
}

export function toEvent(row: EventRow): Event {
    return {
        id: row.id,
        slug: row.slug,
        title: row.title,
        description: row.description ?? undefined,
        category:
            eventCategories.find((category) => category.slug === row.category)
                ?.name ?? row.category,
        area: row.area,
        venue: row.venue,
        startDate: row.starts_at,
        endDate: row.ends_at ?? undefined,
        priceLabel:
            row.price_etb === 0
                ? "Free"
                : `ETB ${row.price_etb.toLocaleString("en-US")}`,
        image:
            row.image_src && row.image_width && row.image_height
                ? {
                      src: row.image_src,
                      alt: row.image_alt ?? "",
                      width: row.image_width,
                      height: row.image_height,
                  }
                : undefined,
        location:
            row.lat !== null && row.lng !== null
                ? {
                      lat: row.lat,
                      lng: row.lng,
                      address: row.address ?? undefined,
                  }
                : undefined,
        isSample: row.is_sample,
    };
}

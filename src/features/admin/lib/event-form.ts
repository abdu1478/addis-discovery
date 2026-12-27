import { eventCategories } from "@/features/events/data/categories";
import type { AdminEvent } from "../queries/get-admin-events";
import { eventPictures } from "./pictures";

export type EventField =
    | "title"
    | "description"
    | "category"
    | "area"
    | "venue"
    | "address"
    | "coordinates"
    | "startsAt"
    | "endsAt"
    | "price"
    | "picture";

export type EventErrors = Partial<Record<EventField, string>>;

const LOCAL_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
const COORDINATES = /^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/;
const MAX_PRICE = 1_000_000;

const addisTime = new Intl.DateTimeFormat("sv-SE", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Africa/Addis_Ababa",
});

/** ISO timestamp to the value of a datetime-local input, in Addis Ababa time. */
export function toAddisInput(iso: string | null | undefined): string {
    return iso ? addisTime.format(new Date(iso)).replace(" ", "T") : "";
}

/** The reverse. Ethiopia is UTC+3 all year. Null when the value is not a real date. */
export function fromAddisInput(value: string): string | null {
    if (!LOCAL_TIME.test(value)) return null;
    const date = new Date(`${value}:00+03:00`);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export function toFormValues(event?: AdminEvent): Record<EventField, string> {
    return {
        title: event?.title ?? "",
        description: event?.description ?? "",
        category: event?.category ?? "",
        area: event?.area ?? "",
        venue: event?.venue ?? "",
        address: event?.address ?? "",
        coordinates:
            event && event.lat !== null && event.lng !== null
                ? `${event.lat}, ${event.lng}`
                : "",
        startsAt: toAddisInput(event?.starts_at),
        endsAt: toAddisInput(event?.ends_at),
        price: String(event?.price_etb ?? 0),
        picture: event?.image_src ?? "",
    };
}

function pictureColumns(src: string) {
    const picture = eventPictures.find((item) => item.src === src);
    if (picture)
        return {
            image_src: picture.src,
            image_alt: picture.alt,
            image_width: 800,
            image_height: 500,
        };
    if (!src)
        return {
            image_src: null,
            image_alt: null,
            image_width: null,
            image_height: null,
        };
    // A picture that was set in the database: leave it as it is.
    return {};
}

/** Checks the form and turns it into columns of the `events` table. */
export function parseEventForm(formData: FormData) {
    const read = (field: EventField): string => {
        const value = formData.get(field);
        return typeof value === "string" ? value.trim() : "";
    };
    const errors: EventErrors = {};

    const title = read("title");
    const area = read("area");
    const venue = read("venue");
    if (!title) errors.title = "Enter a title.";
    if (!area) errors.area = "Enter the area.";
    if (!venue) errors.venue = "Enter the venue.";

    const category = read("category");
    if (!eventCategories.some((item) => item.slug === category))
        errors.category = "Choose a category.";

    const startsAt = fromAddisInput(read("startsAt"));
    if (!startsAt) errors.startsAt = "Enter the start date and time.";

    const endsAt = read("endsAt") ? fromAddisInput(read("endsAt")) : null;
    if (read("endsAt") && !endsAt)
        errors.endsAt = "Enter a valid date and time.";
    if (startsAt && endsAt && endsAt < startsAt)
        errors.endsAt = "The end must be after the start.";

    const price = Number(read("price") || "0");
    if (!Number.isInteger(price) || price < 0 || price > MAX_PRICE)
        errors.price = "Enter a whole number of birr, or 0 for free.";

    const point = COORDINATES.exec(read("coordinates"));
    const lat = point ? Number(point[1]) : null;
    const lng = point ? Number(point[2]) : null;
    if (
        read("coordinates") &&
        (lat === null ||
            lng === null ||
            Math.abs(lat) > 90 ||
            Math.abs(lng) > 180)
    )
        errors.coordinates =
            "Use latitude, longitude, for example 8.9950, 38.7890.";

    if (Object.keys(errors).length > 0 || !startsAt)
        return { ok: false as const, errors };

    return {
        ok: true as const,
        columns: {
            title,
            description: read("description") || null,
            category,
            area,
            venue,
            address: read("address") || null,
            lat,
            lng,
            starts_at: startsAt,
            ends_at: endsAt,
            price_etb: price,
            ...pictureColumns(read("picture")),
        },
    };
}

/** "Jazz night" on 30 Dec 2026 gives "jazz-night-2026-12-30". Titles with no Latin letters give "event-...". */
export function buildSlug(title: string, startsAt: string): string {
    const words = title
        .normalize("NFKD")
        .toLowerCase()
        .replace(/[\u0300-\u036f'’]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 60)
        .replace(/^-+|-+$/g, "");

    return `${words || "event"}-${toAddisInput(startsAt).slice(0, 10)}`;
}

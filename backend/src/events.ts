export const EVENT_COLUMNS =
    "id, slug, title, description, category, area, venue, address, lat, lng, starts_at, ends_at, price_etb, image_src, image_alt, image_width, image_height, is_sample";

/** Lists leave out the long text: only an event's own page shows it. */
export const EVENT_LIST_COLUMNS =
    "id, slug, title, category, area, venue, address, lat, lng, starts_at, ends_at, price_etb, image_src, image_alt, image_width, image_height, is_sample";

const ADDIS_OFFSET_MS = 3 * 60 * 60 * 1000; // UTC+3 all year

/** "Jazz night" on 30 Dec 2026 gives "jazz-night-2026-12-30". Titles with no Latin letters give "event-...". */
export function buildSlug(title: string, startsAt: string): string {
    const words = title
        .normalize("NFKD")
        .toLowerCase()
        .replace(/[\u0300-\u036f'’]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 60)
        .replace(/^-+|-+$/g, "");
    const addisDate = new Date(Date.parse(startsAt) + ADDIS_OFFSET_MS)
        .toISOString()
        .slice(0, 10);

    return `${words || "event"}-${addisDate}`;
}

const text = { type: "string", minLength: 1, pattern: "\\S" };
const optional = (type: string) => ({ type: [type, "null"] });

/** What an admin may set. The database checks the rest, such as the category and the end date. */
export const eventBody = {
    type: "object",
    additionalProperties: false,
    required: ["title", "category", "area", "venue", "starts_at"],
    properties: {
        title: text,
        description: optional("string"),
        category: text,
        area: text,
        venue: text,
        address: optional("string"),
        lat: { ...optional("number"), minimum: -90, maximum: 90 },
        lng: { ...optional("number"), minimum: -180, maximum: 180 },
        starts_at: { type: "string", format: "date-time" },
        ends_at: { ...optional("string"), format: "date-time" },
        price_etb: { type: "integer", minimum: 0, maximum: 1_000_000 },
        image_src: optional("string"),
        image_alt: optional("string"),
        image_width: optional("integer"),
        image_height: optional("integer"),
    },
} as const;

export interface EventBody {
    title: string;
    starts_at: string;
    [column: string]: unknown;
}

export const idParams = {
    type: "object",
    required: ["id"],
    properties: { id: { type: "string", format: "uuid" } },
} as const;

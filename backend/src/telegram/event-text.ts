import type { EventBody } from "../events.js";

/**
 * Reads events out of messages, and writes them back as "Label: value" lines.
 * The bot stores nothing between messages: when you reply to one of its messages, it reads the event from there.
 */
export interface EventFields {
    title?: string;
    category?: string;
    /** Addis Ababa date, "2026-12-30". */
    date?: string;
    /** Addis Ababa time, "19:30". */
    time?: string;
    endTime?: string;
    /** Only for events that end on a later day. */
    lastDay?: string;
    area?: string;
    venue?: string;
    address?: string;
    price?: number;
    map?: { lat: number; lng: number };
    details?: string;
}

// The slugs and names match src/features/events/data/categories.ts.
const CATEGORIES = [
    {
        slug: "business-tech",
        name: "Business and tech",
        words: /\b(tech\w*|startups?|business|entrepreneur\w*|developers?|hackathon|ai|software|innovation|invest\w*|fintech)\b/gi,
    },
    {
        slug: "nightlife",
        name: "Nightlife",
        words: /\b(dj|club|night ?life|after ?party|party|rave|lounge)\b/gi,
    },
    {
        slug: "music",
        name: "Live music",
        words: /\b(music|concert|live band|band|jazz|azmari|singer|album|acoustic)\b/gi,
    },
    {
        slug: "food-coffee",
        name: "Food and coffee",
        words: /\b(food|coffee|tasting|brunch|dinner|cooking|chefs?|culinary|wine)\b/gi,
    },
    {
        slug: "sports-wellness",
        name: "Sports and wellness",
        words: /\b(run|running|marathon|yoga|hike|hiking|football|tournament|fitness|wellness|cycling|sports?)\b/gi,
    },
    {
        slug: "family",
        name: "Family and kids",
        words: /\b(famil(?:y|ies)|kids?|child(?:ren)?|mud|puppets?)\b/gi,
    },
    {
        slug: "festivals-markets",
        name: "Festivals and markets",
        words: /\b(festival|market|bazaar|fair|expo|carnival)\b/gi,
    },
    {
        slug: "art-culture",
        name: "Art and culture",
        words: /\b(art|arts|artists?|gallery|exhibition|theat(?:er|re)|film|poetry|culture|cultural|museum|dance)\b/gi,
    },
    {
        slug: "community-learning",
        name: "Community and learning",
        words: /\b(volunteer\w*|community|workshop|training|seminar|lecture|charity|book club|class|meetup)\b/gi,
    },
];

// The names match src/features/landing/data/neighborhoods.ts.
const AREAS: [name: string, pattern: RegExp][] = [
    ["Bole", /\bbole\b/i],
    ["Kazanchis", /\b[kc]a[zs]anchi?s\b/i],
    ["Piassa", /\bpia(ss|zz)a\b/i],
    ["Sarbet", /\bsar ?bet\b/i],
    ["Megenagna", /\bmegenagna\b/i],
    ["CMC", /\bcmc\b/i],
    ["Gerji", /\bgerji\b/i],
    ["Lideta", /\blideta\b/i],
    ["Arat Kilo", /\b(arat|4) ?kilo\b/i],
    ["Mexico", /\bmexico\b/i],
    ["Old Airport", /\bold airport\b/i],
    ["Entoto", /\bentoto\b/i],
];

const LABELS: Record<string, keyof EventFields> = {
    title: "title",
    event: "title",
    category: "category",
    date: "date",
    when: "date",
    start: "date",
    time: "time",
    "last day": "lastDay",
    area: "area",
    neighborhood: "area",
    venue: "venue",
    location: "venue",
    place: "venue",
    where: "venue",
    address: "address",
    price: "price",
    entrance: "price",
    entry: "price",
    fee: "price",
    ticket: "price",
    tickets: "price",
    map: "map",
    details: "details",
    description: "details",
};

const MAX_LINE = 150;
/** Keeps the bot's reply under Telegram's limit of 4096 characters. */
const MAX_DETAILS = 3000;
const MAX_PRICE = 1_000_000;

const cut = (text: string, length: number) =>
    // Never leave half an emoji at the end.
    text
        .slice(0, length)
        .replace(/[\uD800-\uDBFF]$/, "")
        .trim();
const oneLine = (text: string) =>
    cut(text.replace(/\s+/g, " ").trim(), MAX_LINE) || undefined;
const pad = (value: number) => String(value).padStart(2, "0");

// Dates

const MONTHS = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ");
const MONTH =
    "(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\b\\.?";
const YEAR = "(?:,?\\s+(20\\d\\d)\\b)?";
const DATES: [RegExp, (m: RegExpExecArray) => (string | undefined)[]][] = [
    [/\b(20\d\d)-(\d{1,2})-(\d{1,2})\b/, (m) => [m[1], m[2], m[3]]],
    // Day first, as in Ethiopia.
    [/\b(\d{1,2})[/.-](\d{1,2})[/.-](20\d\d)\b/, (m) => [m[3], m[2], m[1]]],
    [
        new RegExp(
            `\\b(\\d{1,2})(?:st|nd|rd|th)?(?:\\s+of)?\\s+${MONTH}${YEAR}`,
            "i",
        ),
        (m) => [m[3], m[2], m[1]],
    ],
    [
        new RegExp(`\\b${MONTH}\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b${YEAR}`, "i"),
        (m) => [m[3], m[1], m[2]],
    ],
];

const ADDIS_OFFSET_MS = 3 * 60 * 60 * 1000; // UTC+3 all year
const addisToday = (now: Date) =>
    new Date(now.getTime() + ADDIS_OFFSET_MS).toISOString().slice(0, 10);

function findDate(text: string, now: Date) {
    for (const [pattern, order] of DATES) {
        const match = pattern.exec(text);
        if (!match) continue;
        const [year, monthText = "", day] = order(match);
        const month =
            MONTHS.indexOf(monthText.slice(0, 3).toLowerCase()) + 1 ||
            Number(monthText);
        const build = (y: number) => `${y}-${pad(month)}-${pad(Number(day))}`;
        const today = addisToday(now);
        const thisYear = Number(today.slice(0, 4));
        // Without a year, it is the next time that date comes around.
        let date = build(year ? Number(year) : thisYear);
        if (!year && date < today) date = build(thisYear + 1);
        const parsed = new Date(`${date}T00:00:00Z`);
        if (
            Number.isNaN(parsed.getTime()) ||
            parsed.toISOString().slice(0, 10) !== date
        )
            continue;
        return { date, rest: text.replace(match[0], " ") };
    }
    return undefined;
}

// Times

const CLOCK =
    "(?<!\\d)(\\d{1,2})(?:[:.]([0-5]\\d))?(?:\\s*([ap])\\.?m\\b\\.?)?";
const TIME_RANGE = new RegExp(
    `${CLOCK}\\s*(?:[-–—]|to|until|till)\\s*${CLOCK}(?!\\d)`,
    "gi",
);
const TIME = new RegExp(`${CLOCK}(?!\\d)`, "gi");

/**
 * Minutes after midnight, or undefined when the time is unclear. "7:30" alone is unclear: it could be morning, evening,
 * or the Ethiopian clock, which runs six hours behind.
 */
function toMinutes(
    hourText = "",
    minuteText?: string,
    half?: string,
): number | undefined {
    const hour = Number(hourText);
    const minutes = Number(minuteText ?? 0);
    if (half) {
        if (hour < 1 || hour > 12) return undefined;
        const afternoon = half.toLowerCase() === "p" ? 12 : 0;
        return ((hour % 12) + afternoon) * 60 + minutes;
    }
    const is24Hour = minuteText && (hour === 0 || (hour > 12 && hour < 24));
    return is24Hour ? hour * 60 + minutes : undefined;
}

const toClock = (minutes: number) =>
    `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

function findTimes(text: string): Pick<EventFields, "time" | "endTime"> {
    for (const [, h1, m1, half1, h2, m2, half2] of text.matchAll(TIME_RANGE)) {
        const end = toMinutes(h2, m2, half2);
        if (end === undefined) continue;
        let start = toMinutes(h1, m1, half1);
        if (start === undefined && half2) {
            // "6 - 9 PM" starts at 6 PM, but "11 - 2 PM" starts at 11 AM.
            start = toMinutes(h1, m1, half2);
            if (start !== undefined && start > end)
                start = toMinutes(
                    h1,
                    m1,
                    half2 === "p" || half2 === "P" ? "a" : "p",
                );
        } else if (start === undefined && m1 && Number(h1) < 13) {
            start = Number(h1) * 60 + Number(m1); // "9:00 - 17:00"
        }
        if (start !== undefined)
            return { time: toClock(start), endTime: toClock(end) };
    }
    for (const [, hour, minute, half] of text.matchAll(TIME)) {
        const start = toMinutes(hour, minute, half);
        if (start !== undefined) return { time: toClock(start) };
    }
    return {};
}

// Everything else

function findPrice(text: string): number | undefined {
    const amount = "(\\d{1,3}(?:,\\d{3})+|\\d+)(?:\\.00?)?";
    const currency = "(?:etb|birr|br\\b|ብር)";
    const match =
        new RegExp(`${amount}\\s*${currency}`, "i").exec(text) ??
        new RegExp(`${currency}\\.?\\s*${amount}`, "i").exec(text);
    if (match?.[1]) {
        const price = Number(match[1].replaceAll(",", ""));
        return price <= MAX_PRICE ? price : undefined;
    }
    const isFree =
        /\bfree (entry|entrance|admission|event|of charge|to attend)\b|\b(entry|entrance|admission|tickets?|price|fee)\b[^\p{L}\n]*(is )?free\b|^\P{L}*free\P{L}*$|በነፃ|በነጻ/imu;
    return isFree.test(text) ? 0 : undefined;
}

function findCategory(text: string): string | undefined {
    let best: { slug: string; hits: number } | undefined;
    for (const { slug, words } of CATEGORIES) {
        const hits = text.match(words)?.length ?? 0;
        if (hits > (best?.hits ?? 0)) best = { slug, hits };
    }
    return best?.slug;
}

const findArea = (text: string) =>
    AREAS.find(([, pattern]) => pattern.test(text))?.[0];

function readValue(
    field: keyof EventFields,
    value: string,
    now: Date,
): EventFields {
    switch (field) {
        case "date": {
            const found = findDate(value, now);
            // "Date: 30 Dec, 7 PM" gives the time too.
            return found
                ? { date: found.date, ...findTimes(found.rest) }
                : findTimes(value);
        }
        case "time":
            return findTimes(value);
        case "lastDay":
            return { lastDay: findDate(value, now)?.date };
        case "category": {
            const typed = value.trim().toLowerCase();
            const exact = CATEGORIES.find(
                ({ slug, name }) =>
                    slug === typed || name.toLowerCase() === typed,
            );
            return { category: exact?.slug ?? findCategory(value) };
        }
        case "area":
            return { area: findArea(value) ?? oneLine(value) };
        case "price": {
            const bare = /^\s*(\d[\d,]*)\s*$/.exec(value)?.[1];
            return {
                price: findPrice(bare ? `${bare} ETB` : value),
            };
        }
        case "map": {
            const [lat, lng] = value.split(",").map(Number);
            const isPoint =
                lat !== undefined &&
                lng !== undefined &&
                Math.abs(lat) <= 90 &&
                Math.abs(lng) <= 180;
            return isPoint ? { map: { lat, lng } } : {};
        }
        case "details":
            return { details: cut(value.trim(), MAX_DETAILS) || undefined };
        default:
            return { [field]: oneLine(value) };
    }
}

/** Leaves out what was not found, so it never replaces something that was. */
export function merge(...parts: EventFields[]): EventFields {
    return Object.assign(
        {},
        ...parts.map((part) =>
            Object.fromEntries(
                Object.entries(part).filter(([, value]) => value !== undefined),
            ),
        ),
    ) as EventFields;
}

/** Reads the "Label: value" lines. Details run to the end of the message. */
export function readLabels(text: string, now: Date) {
    let fields: EventFields = {};
    const others: string[] = [];
    const lines = text.split("\n");
    for (const [index, line] of lines.entries()) {
        // Posts often put an emoji before the label.
        const match = /^[^\p{L}\p{N}]*(\p{L}[\p{L} ]*?)\s*[:：]\s*(.*)$/u.exec(
            line,
        );
        const label = match?.[1]?.toLowerCase() ?? "";
        const field = Object.hasOwn(LABELS, label) ? LABELS[label] : undefined;
        if (!field) {
            others.push(line);
            continue;
        }
        const isDetails = field === "details";
        const value = isDetails
            ? [match?.[2], ...lines.slice(index + 1)].join("\n")
            : (match?.[2] ?? "");
        fields = merge(fields, readValue(field, value, now));
        if (isDetails) break;
    }
    return { fields, others };
}

/** Reads a new event from a post written for people. What it cannot find is left out. */
export function readPost(text: string, now: Date): EventFields {
    const { fields, others } = readLabels(text, now);

    const titleLine = fields.title
        ? -1
        : others.findIndex((line) => /[\p{L}\p{N}]/u.test(line));
    const title = others[titleLine]
        ?.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "")
        .replace(/^[^\p{L}\p{N}"“(]+/u, "");
    const details = others
        .filter((_, index) => index > titleLine)
        .join("\n")
        .trim();

    const date = findDate(text, now);
    // "Local time" can mean the Ethiopian clock, so ask instead of guessing.
    const times = /local time/i.test(text) ? {} : findTimes(date?.rest ?? text);
    const area = findArea(text);
    const place =
        /📍\s*(.+)/u.exec(text)?.[1] ??
        /\bat (?:the )?(\p{Lu}[^\n,.|!]*)/u.exec(text)?.[1];

    const event = merge(
        {
            title: title && oneLine(title),
            category: findCategory(text),
            date: date?.date,
            ...times,
            area,
            venue: place && oneLine(place),
            price: findPrice(text),
            details: cut(details, MAX_DETAILS) || undefined,
        },
        fields,
    );
    if (/local time/i.test(text)) {
        delete event.time;
        delete event.endTime;
    }
    // "Ghion Hotel, Bole" is the venue and the area.
    const parts = event.venue?.split(",") ?? [];
    if (parts.length > 1 && findArea(parts.at(-1) ?? "") === event.area)
        event.venue = oneLine(parts.slice(0, -1).join(","));
    return event;
}

/** Reads the event back from one of the bot's own messages. */
export function readOwnMessage(text: string, now: Date) {
    const start = text.search(/^Title:/m);
    return start === -1 ? undefined : readLabels(text.slice(start), now).fields;
}

const REQUIRED = [
    ["title", "Title", "Jazz night"],
    ["category", "Category", "Live music"],
    ["date", "Date", "30 Dec 2026"],
    ["time", "Time", "7:30 PM"],
    ["area", "Area", "Bole"],
    ["venue", "Venue", "Ghion Hotel"],
    ["price", "Price", "350, or Free"],
] as const;

export function missingFields(event: EventFields) {
    return REQUIRED.filter(([field]) => event[field] === undefined).map(
        ([field, label, example]) => ({ field, label, example }),
    );
}

/** Applies a correction. An answer without a label is for the only thing that is missing. */
export function applyReply(
    text: string,
    event: EventFields,
    now: Date,
): EventFields {
    let { fields } = readLabels(text, now);
    const [missing, ...more] = missingFields(event);
    if (Object.keys(fields).length === 0 && missing && more.length === 0)
        fields = merge(readValue(missing.field, text, now));

    const changed = merge(event, fields);
    // A new time replaces the old end time too, and a later date replaces an earlier last day.
    if (fields.time && !fields.endTime) delete changed.endTime;
    if (changed.date && changed.lastDay && changed.lastDay <= changed.date)
        delete changed.lastDay;
    return changed;
}

const dayFormat = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
});
const showDay = (date: string) =>
    dayFormat.format(new Date(`${date}T00:00:00Z`)).replace("Sept", "Sep");

function showTime(clock: string): string {
    const [hour = 0, minute = 0] = clock.split(":").map(Number);
    return `${hour % 12 || 12}:${pad(minute)} ${hour < 12 ? "AM" : "PM"}`;
}

export function writeEvent(event: EventFields): string {
    const category = CATEGORIES.find(({ slug }) => slug === event.category);
    const times = [event.time, event.endTime].filter(
        (time) => time !== undefined,
    );
    const price = event.price === 0 ? "Free" : `${event.price} ETB`;
    const lines: [string, string | undefined][] = [
        ["Category", category?.name],
        ["Date", event.date && showDay(event.date)],
        ["Time", times.map(showTime).join(" - ")],
        ["Last day", event.lastDay && showDay(event.lastDay)],
        ["Area", event.area],
        ["Venue", event.venue],
        ["Address", event.address],
        ["Price", event.price === undefined ? undefined : price],
        ["Map", event.map && `${event.map.lat}, ${event.map.lng}`],
        ["Details", event.details],
    ];
    return [
        `Title: ${event.title ?? ""}`,
        ...lines
            .filter(([, value]) => value)
            .map(([label, value]) => `${label}: ${value}`),
    ].join("\n");
}

export const hasPassed = (event: EventFields, now: Date) =>
    event.date !== undefined && (event.lastDay ?? event.date) < addisToday(now);

const DAY_MS = 24 * 60 * 60 * 1000;
const fromAddis = (date: string, clock: string) =>
    new Date(`${date}T${clock}:00+03:00`);

/** Turns a complete event into columns of the `events` table. */
export function toColumns(event: EventFields): EventBody {
    const { title, date, time, endTime, lastDay } = event;
    if (!title || !date || !time) throw new Error("The event is not complete.");

    const startsAt = fromAddis(date, time);
    let endsAt: Date | null = null;
    if (lastDay) endsAt = fromAddis(lastDay, endTime ?? "23:59");
    else if (endTime) {
        endsAt = fromAddis(date, endTime);
        // "9 PM - 2 AM" ends the next day.
        if (endsAt <= startsAt) endsAt = new Date(endsAt.getTime() + DAY_MS);
    }
    return {
        title,
        category: event.category,
        area: event.area,
        venue: event.venue,
        address: event.address ?? null,
        description: event.details ?? null,
        starts_at: startsAt.toISOString(),
        ends_at: endsAt?.toISOString() ?? null,
        price_etb: event.price,
        lat: event.map?.lat ?? null,
        lng: event.map?.lng ?? null,
    };
}

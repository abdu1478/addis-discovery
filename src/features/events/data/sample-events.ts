import { toEvent, type EventRow } from "../queries/event-row";
import type { Event } from "../types/event";

type SampleEvent = Pick<
    EventRow,
    "slug" | "title" | "category" | "area" | "venue" | "price_etb"
> & {
    lat: number;
    lng: number;
    daysAhead: number;
    /** Addis Ababa time, HH:mm. */
    time: string;
    imageSrc: string;
    imageAlt: string;
};

/** The same demo events as database/seed.sql. Shown when the database cannot be reached. */
const sampleEvents: readonly SampleEvent[] = [
    {
        slug: "sunset-jazz-on-the-terrace",
        title: "Sunset jazz on the terrace",
        category: "music",
        area: "Bole",
        venue: "Rooftop terrace",
        lat: 8.995,
        lng: 38.789,
        daysAhead: 3,
        time: "19:30",
        price_etb: 350,
        imageSrc: "/images/events/jazz.svg",
        imageAlt:
            "Illustration of a vinyl record under stage lights with golden music notes",
    },
    {
        slug: "addis-coffee-culture-weekend",
        title: "Addis coffee culture weekend",
        category: "food-coffee",
        area: "Kazanchis",
        venue: "Community courtyard",
        lat: 9.017,
        lng: 38.772,
        daysAhead: 6,
        time: "10:00",
        price_etb: 0,
        imageSrc: "/images/events/coffee.svg",
        imageAlt:
            "Illustration of a steaming coffee cup surrounded by roasted coffee beans",
    },
    {
        slug: "contemporary-art-walk",
        title: "Contemporary art walk",
        category: "art-culture",
        area: "Piassa",
        venue: "Gallery district",
        lat: 9.035,
        lng: 38.752,
        daysAhead: 10,
        time: "16:00",
        price_etb: 0,
        imageSrc: "/images/events/art.svg",
        imageAlt:
            "Illustration of three framed abstract artworks in bright colors",
    },
    {
        slug: "entoto-sunrise-community-run",
        title: "Entoto sunrise community run",
        category: "sports-wellness",
        area: "Entoto",
        venue: "Entoto trailhead",
        lat: 9.084,
        lng: 38.763,
        daysAhead: 15,
        time: "06:00",
        price_etb: 0,
        imageSrc: "/images/events/run.svg",
        imageAlt:
            "Illustration of a winding trail through green hills and eucalyptus trees at sunrise",
    },
    {
        slug: "startup-meetup-build-in-public",
        title: "Startup meetup: build in public",
        category: "business-tech",
        area: "Sarbet",
        venue: "Co-working space",
        lat: 8.996,
        lng: 38.735,
        daysAhead: 21,
        time: "18:00",
        price_etb: 0,
        imageSrc: "/images/events/meetup.svg",
        imageAlt:
            "Illustration of overlapping chat bubbles for a community meetup",
    },
    {
        slug: "weekend-craft-and-food-market",
        title: "Weekend craft and food market",
        category: "festivals-markets",
        area: "Megenagna",
        venue: "Open-air market",
        lat: 9.02,
        lng: 38.801,
        daysAhead: 28,
        time: "11:00",
        price_etb: 50,
        imageSrc: "/images/events/market.svg",
        imageAlt:
            "Illustration of a striped market stall with colorful bunting flags",
    },
    {
        slug: "late-night-dj-set",
        title: "Late-night DJ set",
        category: "nightlife",
        area: "Kazanchis",
        venue: "City lounge",
        lat: 9.017,
        lng: 38.772,
        daysAhead: 35,
        time: "22:00",
        price_etb: 400,
        imageSrc: "/images/events/night.svg",
        imageAlt: "Illustration of a mirrored disco ball with beams of light",
    },
];

/** Demo events dated from today, soonest first. */
export function getSampleEvents(): Event[] {
    return sampleEvents.map(
        ({ daysAhead, time, imageSrc, imageAlt, ...event }) =>
            toEvent({
                ...event,
                id: `sample-${event.slug}`,
                description: null,
                address: null,
                starts_at: addisDateTime(daysAhead, time),
                ends_at: null,
                image_src: imageSrc,
                image_alt: imageAlt,
                image_width: 800,
                image_height: 500,
                is_sample: true,
            }),
    );
}

/** Addis Ababa is UTC+3 all year. */
function addisDateTime(daysAhead: number, time: string): string {
    const day = new Date(Date.now() + (daysAhead * 24 + 3) * 60 * 60 * 1000);
    return new Date(
        `${day.toISOString().slice(0, 10)}T${time}:00+03:00`,
    ).toISOString();
}

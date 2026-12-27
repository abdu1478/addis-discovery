import type { Event } from "../types/event";

const ADDIS_UTC_OFFSET_HOURS = 3;

/** ISO timestamp for a local Addis Ababa time, a number of days from `now`. */

function atAddisTime(
    now: Date,
    daysFromNow: number,
    hour: number,
    minute = 0,
): string {
    const utc = Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate() + daysFromNow,
        hour - ADDIS_UTC_OFFSET_HOURS,
        minute,
    );
    return new Date(utc).toISOString();
}

export function buildSampleEvents(now: Date): Event[] {
    return [
        {
            id: "sample-jazz",
            slug: "sunset-jazz-on-the-terrace",
            title: "Sunset jazz on the terrace",
            category: "Live music",
            area: "Bole",
            venue: "Rooftop terrace",
            startDate: atAddisTime(now, 1, 19, 30),
            priceLabel: "ETB 350",
            image: {
                src: "/images/events/jazz.svg",
                alt: "Illustration of a vinyl record under stage lights with golden music notes",
                width: 800,
                height: 500,
            },
            location: {
                lat: 8.9806,
                lng: 38.7578,
                address: "123 Bole Road, Addis Ababa, Ethiopia",
            },
        },
        {
            id: "sample-coffee",
            slug: "addis-coffee-culture-weekend",
            title: "Addis coffee culture weekend",
            category: "Food and coffee",
            area: "Kazanchis",
            venue: "Community courtyard",
            startDate: atAddisTime(now, 2, 10),
            priceLabel: "Free",
            image: {
                src: "/images/events/coffee.svg",
                alt: "Illustration of a steaming coffee cup surrounded by roasted coffee beans",
                width: 800,
                height: 500,
            },
            location: {
                lat: 8.9806,
                lng: 38.7578,
                address: "456 Kazanchis Street, Addis Ababa, Ethiopia",
            },
        },
        {
            id: "sample-art",
            slug: "contemporary-art-walk",
            title: "Contemporary art walk",
            category: "Art and culture",
            area: "Piassa",
            venue: "Gallery district",
            startDate: atAddisTime(now, 2, 16),
            priceLabel: "Free",
            image: {
                src: "/images/events/art.svg",
                alt: "Illustration of three framed abstract artworks in bright colors",
                width: 800,
                height: 500,
            },
            location: {
                lat: 8.9806,
                lng: 38.7578,
                address: "789 Piassa Avenue, Addis Ababa, Ethiopia",
            },
        },
        {
            id: "sample-run",
            slug: "entoto-sunrise-community-run",
            title: "Entoto sunrise community run",
            category: "Sports and wellness",
            area: "Entoto",
            venue: "Entoto trailhead",
            startDate: atAddisTime(now, 3, 6),
            priceLabel: "Free",
            image: {
                src: "/images/events/run.svg",
                alt: "Illustration of a winding trail through green hills and eucalyptus trees at sunrise",
                width: 800,
                height: 500,
            },
            location: {
                lat: 8.9806,
                lng: 38.7578,
                address: "Entoto Trailhead, Addis Ababa, Ethiopia",
            },
        },
        {
            id: "sample-meetup",
            slug: "startup-meetup-build-in-public",
            title: "Startup meetup: build in public",
            category: "Business and tech",
            area: "Sarbet",
            venue: "Co-working space",
            startDate: atAddisTime(now, 4, 18),
            priceLabel: "Free",
            image: {
                src: "/images/events/meetup.svg",
                alt: "Illustration of overlapping chat bubbles for a community meetup",
                width: 800,
                height: 500,
            },
            location: {
                lat: 8.9806,
                lng: 38.7578,
                address: "101 Sarbet Lane, Addis Ababa, Ethiopia",
            },
        },
        {
            id: "sample-market",
            slug: "weekend-craft-and-food-market",
            title: "Weekend craft and food market",
            category: "Festivals and markets",
            area: "Megenagna",
            venue: "Open-air market",
            startDate: atAddisTime(now, 5, 11),
            priceLabel: "ETB 50",
            image: {
                src: "/images/events/market.svg",
                alt: "Illustration of a striped market stall with colorful bunting flags",
                width: 800,
                height: 500,
            },
            location: {
                lat: 8.9806,
                lng: 38.7578,
                address: "202 Megenagna Square, Addis Ababa, Ethiopia",
            },
        },
        {
            id: "sample-night",
            slug: "late-night-dj-set",
            title: "Late-night DJ set",
            category: "Nightlife",
            area: "Kazanchis",
            venue: "City lounge",
            startDate: atAddisTime(now, 6, 22),
            priceLabel: "ETB 400",
            image: {
                src: "/images/events/night.svg",
                alt: "Illustration of a mirrored disco ball with beams of light",
                width: 800,
                height: 500,
            },
            location: {
                lat: 8.9806,
                lng: 38.7578,
                address: "303 Kazanchis Boulevard, Addis Ababa, Ethiopia",
            },
        },
    ];
}

import { siteConfig } from "@/config/site";
import { absoluteUrl } from "./url";
import type { Event } from "@/features/events/types/event";

export type JsonLdObject = Record<string, unknown>;

export interface FaqEntry {
    question: string;
    answer: string;
}

const organizationId = `${siteConfig.url}/#organization`;

export function organizationJsonLd(): JsonLdObject {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.name,
        url: absoluteUrl("/"),
        description: siteConfig.description,
        areaServed: {
            "@type": "City",
            name: siteConfig.city,
            containedInPlace: { "@type": "Country", name: siteConfig.country },
        },
        // Only list the Telegram channel once a real one is configured.
        ...(siteConfig.social.telegramIsConfigured
            ? { sameAs: [siteConfig.social.telegramUrl] }
            : {}),
    };
}

export function websiteJsonLd(): JsonLdObject {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: absoluteUrl("/"),
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: siteConfig.language,
        publisher: { "@id": organizationId },
    };
}

export function faqJsonLd(entries: readonly FaqEntry[]): JsonLdObject {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: entries.map((entry) => ({
            "@type": "Question",
            name: entry.question,
            acceptedAnswer: { "@type": "Answer", text: entry.answer },
        })),
    };
}

function parsePrice(label: string): { price: number; currency: string } | null {
    if (/^free$/i.test(label.trim())) return { price: 0, currency: "ETB" };
    const match = label.match(/ETB\s*([\d,]+(?:\.\d+)?)/i);
    return match?.[1]
        ? { price: Number(match[1].replace(/,/g, "")), currency: "ETB" }
        : null;
}

/** schema.org Event. Only use for real events, never for sample data. */
export function eventJsonLd(event: Event): JsonLdObject {
    const url = absoluteUrl(`/events/${event.slug}`);
    const price = parsePrice(event.priceLabel);

    return {
        "@context": "https://schema.org",
        "@type": "Event",
        "@id": `${url}#event`,
        name: event.title,
        url,
        description:
            event.description ??
            `${event.title} at ${event.venue}, ${event.area}, ${siteConfig.city}.`,
        startDate: event.startDate,
        ...(event.endDate ? { endDate: event.endDate } : {}),
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
            "@type": "Place",
            name: event.venue,
            address: {
                "@type": "PostalAddress",
                ...(event.location?.address
                    ? { streetAddress: event.location.address }
                    : {}),
                addressLocality: siteConfig.city,
                addressCountry: "ET",
            },
            ...(event.location
                ? {
                      geo: {
                          "@type": "GeoCoordinates",
                          latitude: event.location.lat,
                          longitude: event.location.lng,
                      },
                  }
                : {}),
        },
        ...(event.image ? { image: [absoluteUrl(event.image.src)] } : {}),
        ...(price
            ? {
                  offers: {
                      "@type": "Offer",
                      url,
                      price: price.price,
                      priceCurrency: price.currency,
                      availability: "https://schema.org/InStock",
                  },
              }
            : {}),
        organizer: { "@id": `${siteConfig.url}/#organization` },
    };
}

import type { MetadataRoute } from "next";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { getUpcomingEvents } from "@/features/events/queries/get-upcoming-events";

/** The home page, the list, and every real upcoming event. Demo events stay out of search engines. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const events = await getUpcomingEvents();

    return [
        { url: siteConfig.url, changeFrequency: "daily", priority: 1 },
        {
            url: `${siteConfig.url}${routes.events}`,
            changeFrequency: "daily",
            priority: 0.9,
        },
        ...events
            .filter((event) => !event.isSample)
            .map((event) => ({
                url: `${siteConfig.url}${routes.events}/${event.slug}`,
                changeFrequency: "weekly" as const,
                priority: 0.7,
            })),
    ];
}

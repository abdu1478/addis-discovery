const DEFAULT_SITE_URL = "https://addisdiscovery.com";
const DEFAULT_TELEGRAM_URL = "https://t.me/addisdiscovery";

/** On Vercel, the project's production domain (no protocol). Set automatically for Next.js projects. */
const vercelDomain = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;

function stripTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}

/**
 * Single source of truth for site-wide facts.
 * Anything that appears in metadata, structured data or the footer comes from here.
 */
export const siteConfig = {
  name: "Addis Discovery",
  url: stripTrailingSlash(
    process.env.NEXT_PUBLIC_SITE_URL || (vercelDomain ? `https://${vercelDomain}` : DEFAULT_SITE_URL),
  ),
  language: "en",
  ogLocale: "en_US",
  city: "Addis Ababa",
  country: "Ethiopia",
  tagline: "Events and things to do in Addis Ababa",
  description:
    "Discover concerts, art shows, food festivals and community events across Addis Ababa. Browse by date and neighborhood, save favorites, and share with friends.",
  seo: {
    homeTitle: "Addis Discovery | Events & Things to Do in Addis Ababa",
    keywords: [
      "events in Addis Ababa",
      "things to do in Addis Ababa",
      "Addis Ababa concerts",
      "weekend events Addis Ababa",
      "Addis Ababa nightlife",
      "art exhibitions Addis Ababa",
      "Ethiopia events",
    ],
  },
  social: {
    telegramUrl: process.env.NEXT_PUBLIC_TELEGRAM_URL ?? DEFAULT_TELEGRAM_URL,
    telegramIsConfigured: Boolean(process.env.NEXT_PUBLIC_TELEGRAM_URL),
  },
} as const;

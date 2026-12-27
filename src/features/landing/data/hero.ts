import { eventsRoute } from "@/config/routes";
import type { HeroHighlight, QuickLink } from "../types";

export const heroQuickLinks: readonly QuickLink[] = [
  { label: "Today", href: eventsRoute.today },
  { label: "This weekend", href: eventsRoute.weekend },
  { label: "Free events", href: eventsRoute.free },
  { label: "Live music", href: eventsRoute.byCategory("Live music") },
];

export const heroHighlights: readonly HeroHighlight[] = [
  { icon: "check", label: "Free to browse and save" },
  { icon: "shield-check", label: "Listings reviewed by our team" },
  { icon: "globe", label: "In English and Amharic" },
];

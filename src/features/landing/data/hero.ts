import { eventsRoute } from "@/config/routes";
import type { QuickLink } from "../types";

export const heroQuickLinks: readonly QuickLink[] = [
    { label: "Today", href: eventsRoute.today },
    { label: "This weekend", href: eventsRoute.weekend },
    { label: "Free events", href: eventsRoute.free },
    { label: "Live music", href: eventsRoute.byCategory("Live music") },
];

import type { NavGroup, NavLink } from "@/types/navigation";
import { routes } from "./routes";

/** Section ids on the landing page. Used for anchors, headings and navigation. */
export const sectionIds = {
    why: "why-addis-discovery",
    events: "featured-events",
    categories: "categories",
    neighborhoods: "neighborhoods",
    howItWorks: "how-it-works",
    organizers: "organizers",
    telegram: "telegram",
    faq: "faq",
    getStarted: "get-started",
} as const;

export const mainNav: readonly NavLink[] = [
    { label: "Events", href: `/#${sectionIds.events}` },
    { label: "Categories", href: `/#${sectionIds.categories}` },
    { label: "How it works", href: `/#${sectionIds.howItWorks}` },
    { label: "For organizers", href: `/#${sectionIds.organizers}` },
    { label: "FAQ", href: `/#${sectionIds.faq}` },
];
export const accountLinks: readonly NavLink[] = [
    { label: "Saved events", href: routes.favorites },
    { label: "View Profile", href: "/profile" },
];

export const headerActions = {
    signIn: { label: "Sign in", href: routes.signIn },
    listEvent: { label: "List your event", href: routes.submitEvent },
} as const;

export const footerNav: readonly NavGroup[] = [
    {
        title: "Discover",
        links: [
            { label: "Browse events", href: routes.events },
            { label: "Categories", href: `/#${sectionIds.categories}` },
            { label: "Neighborhoods", href: `/#${sectionIds.neighborhoods}` },
        ],
    },
    {
        title: "Organizers",
        links: [
            { label: "List your event", href: routes.submitEvent },
            { label: "Listing guidelines", href: routes.guidelines },
            { label: "Sign in", href: routes.signIn },
        ],
    },
    {
        title: "Company",
        links: [
            { label: "About", href: routes.about },
            { label: "Contact", href: routes.contact },
            { label: "Privacy", href: routes.privacy },
            { label: "Terms", href: routes.terms },
        ],
    },
];

import type { OrganizerPreviewRow } from "../types";

export const organizerBenefits: readonly string[] = [
    "Listing an event is free.",
    "Add photos, a map location, the price and a link for tickets or registration.",
    "Update tickets left or cancel an event in one tap.",
    "Established organizers can earn trusted status and publish without waiting for review.",
    "Want more reach? Sponsored placements are available and always clearly labeled.",
];

export const organizerPreviewRows: readonly OrganizerPreviewRow[] = [
    {
        title: "Sunset jazz on the terrace",
        status: "Published",
        statusTone: "secondary",
        detail: "42 tickets left",
    },
    {
        title: "Contemporary art walk",
        status: "Pending review",
        statusTone: "accent",
        detail: "Submitted today",
    },
    {
        title: "Startup meetup: build in public",
        status: "Draft",
        statusTone: "neutral",
        detail: "Not submitted yet",
    },
];

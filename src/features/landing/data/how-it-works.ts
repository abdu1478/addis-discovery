import type { ProcessStep } from "../types";

export const processSteps: readonly ProcessStep[] = [
    {
        number: 1,
        icon: "search",
        title: "Find it",
        description: "Search, or filter by day, area, category and price.",
        tone: "primary",
    },
    {
        number: 2,
        icon: "bookmark",
        title: "Save it",
        description: "Bookmark an event and it waits in your account.",
        tone: "secondary",
    },
    {
        number: 3,
        icon: "share",
        title: "Share it",
        description: "Send the link to friends and go together.",
        tone: "accent",
    },
];

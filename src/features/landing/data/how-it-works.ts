import type { ProcessStep } from "../types";

export const processSteps: readonly ProcessStep[] = [
  {
    number: 1,
    icon: "search",
    title: "Find it",
    description:
      "Search by keyword, or filter by date, neighborhood, category and price to see what is on near you.",
    tone: "primary",
  },
  {
    number: 2,
    icon: "bookmark",
    title: "Save it",
    description:
      "Save events you like and add them to your calendar. Follow organizers to catch their next event.",
    tone: "secondary",
  },
  {
    number: 3,
    icon: "share",
    title: "Share it",
    description: "Send the event link to friends on Telegram, WhatsApp or Instagram, then go together.",
    tone: "accent",
  },
];

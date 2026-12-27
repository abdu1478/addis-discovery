import type { ValueProp } from "../types";

export const valueProps: readonly ValueProp[] = [
  {
    id: "one-place",
    icon: "map-pin",
    title: "Everything in one place",
    description:
      "Concerts, workshops, markets and meetups from across the city, without hunting through channels and group chats.",
    tone: "primary",
  },
  {
    id: "reviewed",
    icon: "shield-check",
    title: "Listings we review",
    description:
      "Our team checks events from new organizers. Verified organizers carry a badge, so you know who is behind an event.",
    tone: "secondary",
  },
  {
    id: "plan",
    icon: "calendar",
    title: "Plan in a tap",
    description:
      "Save the events you like and add them to your calendar. Every event shows its venue on a map.",
    tone: "accent",
  },
  {
    id: "share",
    icon: "share",
    title: "Easy to share",
    description:
      "Each event has its own link that previews well on Telegram, WhatsApp and Instagram, so friends see what you mean.",
    tone: "primary",
  },
];

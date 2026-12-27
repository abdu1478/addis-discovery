import type { FaqItem } from "../types";

/** Plain-text answers. They are also used for the FAQ structured data, so keep them free of markup. */
export const faqItems: readonly FaqItem[] = [
  {
    question: "What is Addis Discovery?",
    answer:
      "Addis Discovery is a free website that helps you find concerts, art shows, food festivals, meetups and other public events happening in Addis Ababa, Ethiopia.",
  },
  {
    question: "Is it free to use?",
    answer:
      "Yes. Browsing events, saving them and following organizers is free for everyone. Organizers can list events for free, and sponsored placements are available for extra visibility.",
  },
  {
    question: "Can I buy tickets on Addis Discovery?",
    answer:
      "Not at launch. Each event page shows the price and links to the organizer’s ticket or registration page, or shows how to contact them.",
  },
  {
    question: "How do I list my event?",
    answer:
      "Create an account, add your organizer profile and submit your event with its date, venue, price and photos. We review events from new organizers before they appear, and trusted organizers can publish directly.",
  },
  {
    question: "Which events can be listed?",
    answer:
      "Public events in Addis Ababa such as music, arts, food, sports, business, community and family events. Listings must be accurate and lawful. Political and religious events are not accepted at launch.",
  },
  {
    question: "Which areas of the city are covered?",
    answer:
      "We start with Addis Ababa, including neighborhoods such as Bole, Kazanchis, Piassa, Sarbet and Megenagna. More Ethiopian cities will follow.",
  },
  {
    question: "Is the site available in Amharic?",
    answer:
      "Addis Discovery is being built for both English and Amharic, so you can browse in the language you prefer.",
  },
];

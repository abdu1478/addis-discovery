import type { FaqItem } from "../types";

/** Plain-text answers. They are also used for the FAQ structured data, so keep them free of markup. */
export const faqItems: readonly FaqItem[] = [
    {
        question: "What is Addis Discovery?",
        answer: "Addis Discovery is a free website that helps you find concerts, art shows, food festivals, meetups and other public events happening in Addis Ababa, Ethiopia.",
    },
    {
        question: "Is it free to use?",
        answer: "Yes. Browsing events and saving them to your account is free for everyone.",
    },
    {
        question: "Can I buy tickets on Addis Discovery?",
        answer: "No. Each event page shows the date, the place and the price, and you pay the organizer directly.",
    },
    {
        question: "How do I list my event?",
        answer: "Organizers cannot submit events themselves yet. For now our team adds and checks every event before it appears.",
    },
    {
        question: "Which events can be listed?",
        answer: "Public events in Addis Ababa such as music, arts, food, sports, business, community and family events. Listings must be accurate and lawful. Political and religious events are not accepted at launch.",
    },
    {
        question: "Which areas of the city are covered?",
        answer: "We start with Addis Ababa, including neighborhoods such as Bole, Kazanchis, Piassa, Sarbet and Megenagna. More Ethiopian cities will follow.",
    },
    {
        question: "Is the site available in Amharic?",
        answer: "Not yet. The site is in English for now, and an Amharic version is planned.",
    },
];

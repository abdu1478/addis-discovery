import type { EventCategory } from "../types/category";

export const eventCategories: readonly EventCategory[] = [
    {
        slug: "music",
        name: "Live music",
        blurb: "Jazz nights, concerts and open-mic evenings across the city.",
        icon: "music",
        tone: "primary",
    },
    {
        slug: "art-culture",
        name: "Art and culture",
        blurb: "Exhibitions, gallery walks, theater and film.",
        icon: "image",
        tone: "secondary",
    },
    {
        slug: "food-coffee",
        name: "Food and coffee",
        blurb: "Coffee festivals, tastings and street food.",
        icon: "coffee",
        tone: "accent",
    },
    {
        slug: "business-tech",
        name: "Business and tech",
        blurb: "Meetups, workshops and networking.",
        icon: "laptop",
        tone: "secondary",
    },
    {
        slug: "sports-wellness",
        name: "Sports and wellness",
        blurb: "Group runs, yoga, hikes and tournaments.",
        icon: "trophy",
        tone: "primary",
    },
    {
        slug: "family",
        name: "Family and kids",
        blurb: "Shows and activities for all ages.",
        icon: "users",
        tone: "accent",
    },
    {
        slug: "festivals-markets",
        name: "Festivals and markets",
        blurb: "Open-air fairs and craft markets.",
        icon: "sparkles",
        tone: "primary",
    },
    {
        slug: "nightlife",
        name: "Nightlife",
        blurb: "Late sets, lounges and parties.",
        icon: "moon",
        tone: "secondary",
    },
    {
        slug: "community-learning",
        name: "Community and learning",
        blurb: "Talks, classes and volunteering.",
        icon: "book-open",
        tone: "accent",
    },
];

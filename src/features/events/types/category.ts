import type { IconName } from "@/components/ui/Icon";
import type { Tone } from "@/components/ui/tone";

export type CategorySlug =
    | "music"
    | "art-culture"
    | "food-coffee"
    | "business-tech"
    | "sports-wellness"
    | "family"
    | "festivals-markets"
    | "nightlife"
    | "community-learning";

export interface EventCategory {
    slug: CategorySlug;
    /** Display name. Events refer to their category by this name. */
    name: string;
    blurb: string;
    icon: IconName;
    tone: Tone;
}

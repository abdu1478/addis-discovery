import Link from "next/link";
import { AppImage } from "@/components/ui/AppImage";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/formatDate";
import { findCategoryByName } from "../lib/categories";
import type { Event } from "../types/event";
import FavoriteButton from "./favorite-button";

interface EventCardProps {
    event: Event;
    /** Heading level of the title. Use "h3" when the card sits under a section heading. */
    headingLevel?: "h2" | "h3";
    /** Preload the cover image. Only for a card visible without scrolling. */
    preload?: boolean;
}

/** A server component. Only the save button needs the browser, so only it ships JavaScript. */
export default function EventCard({
    event,
    headingLevel = "h2",
    preload = false,
}: EventCardProps) {
    const Heading = headingLevel;
    const category = findCategoryByName(event.category);
    const formattedDate = formatDate(new Date(event.startDate));

    return (
        <article className="rounded-card bg-surface shadow-card focus-within:shadow-card-hover hover:shadow-card-hover relative flex h-full flex-col overflow-hidden transition-shadow duration-300">
            {event.image ? (
                <div className="bg-surface-muted relative aspect-8/5 overflow-hidden">
                    <AppImage
                        src={event.image.src}
                        alt={event.image.alt}
                        width={event.image.width}
                        height={event.image.height}
                        preload={preload}
                        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                        className="h-full w-full object-cover"
                    />
                </div>
            ) : null}

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                        <Badge tone={category?.tone ?? "primary"}>
                            {event.category}
                        </Badge>
                        {event.isSample ? (
                            <Badge tone="neutral">Sample</Badge>
                        ) : null}
                    </div>
                    <FavoriteButton
                        eventId={event.id}
                        eventTitle={event.title}
                    />
                </div>

                <Heading className="font-display mt-4 text-xl leading-snug font-bold">
                    <Link
                        href={`${routes.events}/${event.slug}`}
                        className="after:absolute after:inset-0"
                    >
                        {event.title}
                    </Link>
                </Heading>

                <dl className="text-foreground-muted mt-4 mb-5 space-y-2.5 text-sm sm:text-base">
                    <div className="flex items-start gap-2.5">
                        <dt className="sr-only">When</dt>
                        <Icon
                            name="calendar"
                            size={20}
                            className="text-interactive mt-0.5 shrink-0"
                        />
                        <dd>
                            <time dateTime={event.startDate}>
                                {formattedDate}
                            </time>
                        </dd>
                    </div>
                    <div className="flex items-start gap-2.5">
                        <dt className="sr-only">Where</dt>
                        <Icon
                            name="map-pin"
                            size={20}
                            className="text-interactive mt-0.5 shrink-0"
                        />
                        <dd>
                            {event.venue}
                            <br />
                            {event.area}, {siteConfig.city}
                        </dd>
                    </div>
                </dl>

                <div className="border-border mt-auto border-t pt-4">
                    <span className="sr-only">Price: </span>
                    <span className="text-foreground font-semibold">
                        {event.priceLabel}
                    </span>
                </div>
            </div>
        </article>
    );
}

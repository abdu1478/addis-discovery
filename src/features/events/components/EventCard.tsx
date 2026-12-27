import Link from "next/link";
import { AppImage } from "@/components/ui/AppImage";
import { Icon } from "@/components/ui/Icon";
import { toneStyles } from "@/components/ui/tone";
import { routes } from "@/config/routes";
import { cn } from "@/lib/cn";
import { formatDate, posterDate } from "@/lib/formatDate";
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

/** An event as a small poster. A server component: only the save button ships JavaScript. */
export default function EventCard({
    event,
    headingLevel = "h2",
    preload = false,
}: EventCardProps) {
    const Heading = headingLevel;
    const category = findCategoryByName(event.category);
    const tone = toneStyles[category?.tone ?? "primary"];
    const startsAt = new Date(event.startDate);
    const date = posterDate(startsAt);

    return (
        <article
            className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-xl",
                tone.soft,
            )}
        >
            <div
                className={cn(
                    "relative flex aspect-8/5 items-center justify-center overflow-hidden",
                    tone.solid,
                )}
            >
                {event.image ? (
                    <AppImage
                        src={event.image.src}
                        alt={event.image.alt}
                        width={event.image.width}
                        height={event.image.height}
                        preload={preload}
                        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-104"
                    />
                ) : (
                    <Icon name={category?.icon ?? "calendar"} size={88} />
                )}
                {event.isSample ? (
                    <span className="text-ink-900 absolute top-3 left-3 rounded-md bg-white px-2 py-0.5 text-sm font-semibold">
                        Sample
                    </span>
                ) : null}
            </div>

            <div className="flex flex-1 flex-col p-5">
                <time
                    dateTime={event.startDate}
                    aria-label={formatDate(startsAt)}
                    className="font-poster flex items-end gap-2.5"
                >
                    <span className="text-7xl leading-[0.75]">{date.day}</span>
                    <span className="text-xl leading-[0.95]">
                        {date.month}
                        <br />
                        {date.weekday}
                    </span>
                </time>

                <Heading className="font-poster mt-6 text-3xl leading-[0.98]">
                    <Link
                        href={`${routes.events}/${event.slug}`}
                        className="after:absolute after:inset-0"
                    >
                        {event.title}
                    </Link>
                </Heading>
                <p className="mt-3 mb-4">
                    {event.venue}, {event.area}
                </p>

                <div className="mt-auto flex items-center justify-between">
                    <p className="text-lg font-bold">
                        <span className="sr-only">Price: </span>
                        {event.priceLabel}
                    </p>
                    <FavoriteButton
                        eventId={event.id}
                        eventTitle={event.title}
                    />
                </div>
            </div>
        </article>
    );
}

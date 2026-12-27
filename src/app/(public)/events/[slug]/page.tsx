import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { AppImage } from "@/components/ui/AppImage";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { eventsRoute, routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import FavoriteButton from "@/features/events/components/favorite-button";
import { findCategoryByName } from "@/features/events/lib/categories";
import { getEventBySlug } from "@/features/events/queries/get-event-by-slug";
import { cn } from "@/lib/cn";
import { formatDate, posterDate } from "@/lib/formatDate";
import { toneStyles } from "@/components/ui/tone";
import { googleMapsDirectionsUrl } from "@/lib/map";
import { buildPageMetadata } from "@/lib/metadata";
import { eventJsonLd } from "@/lib/structured-data";
import { EventMap } from "@/features/map/components/EventMap";
import { Suspense } from "react";
import { EventsGridSkeleton } from "@/features/events/components/EventCardSkeleton";
import { RelatedEvents } from "@/features/events/components/RelatedEvents";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const event = await getEventBySlug(slug);

    if (!event) {
        return {
            title: "Event not found",
            robots: { index: false, follow: false },
        };
    }

    const description = `${event.title} at ${event.venue}, ${event.area}, ${siteConfig.city}. ${formatDate(
        new Date(event.startDate),
    )}. ${event.priceLabel}.`;

    const base = buildPageMetadata({
        title: event.title,
        description,
        path: `${routes.events}/${event.slug}`,
        noIndex: event.isSample, // sample events must not be indexed
    });

    return {
        ...base,
        openGraph: {
            ...base.openGraph,
            images: event.image
                ? [
                      {
                          url: event.image.src,
                          width: event.image.width,
                          height: event.image.height,
                          alt: event.image.alt,
                      },
                  ]
                : undefined,
        },
    };
}

export default async function EventDetailsPage({ params }: Props) {
    const { slug } = await params;
    const event = await getEventBySlug(slug);

    if (!event) notFound();

    const category = findCategoryByName(event.category);
    const tone = toneStyles[category?.tone ?? "primary"];
    const date = posterDate(new Date(event.startDate));
    const startsAt = formatDate(new Date(event.startDate));
    const endsAt = event.endDate ? formatDate(new Date(event.endDate)) : null;
    const directionsUrl = googleMapsDirectionsUrl(
        event.location ?? `${event.venue}, ${event.area}, ${siteConfig.city}`,
    );

    return (
        <>
            {!event.isSample ? <JsonLd data={eventJsonLd(event)} /> : null}

            {/* The poster: starts behind the floating header. */}
            <div
                className={cn(
                    "-mt-19 pt-28 pb-12 lg:pt-32 lg:pb-16",
                    tone.solid,
                )}
            >
                <Container>
                    <nav aria-label="Breadcrumb">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li>
                                <Link
                                    href={routes.events}
                                    className="underline underline-offset-4"
                                >
                                    Events
                                </Link>
                            </li>
                            <li aria-hidden="true">/</li>
                            <li>
                                <Link
                                    href={eventsRoute.byCategory(
                                        event.category,
                                    )}
                                    className="underline underline-offset-4"
                                >
                                    {event.category}
                                </Link>
                            </li>
                        </ol>
                    </nav>

                    <div className="mt-8 grid gap-6 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-12">
                        <p
                            className="font-poster flex items-end gap-3"
                            aria-hidden="true"
                        >
                            <span className="text-[7rem] leading-[0.75] lg:text-[11rem]">
                                {date.day}
                            </span>
                            <span className="text-3xl leading-[0.95] lg:text-5xl">
                                {date.month}
                                <br />
                                {date.weekday}
                            </span>
                        </p>
                        <div>
                            {event.isSample ? (
                                <Badge tone="neutral">Sample event</Badge>
                            ) : null}
                            <h1 className="font-poster text-heading mt-3">
                                {event.title}
                            </h1>
                            <p className="mt-3 text-lg">
                                {event.venue}, {event.area}
                            </p>
                        </div>
                    </div>
                </Container>
            </div>

            <Container className="pb-16">
                <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
                    <div className="space-y-10">
                        {event.image ? (
                            <div className="bg-surface-muted relative aspect-8/5 overflow-hidden rounded-xl">
                                <AppImage
                                    src={event.image.src}
                                    alt={event.image.alt}
                                    width={event.image.width}
                                    height={event.image.height}
                                    preload
                                    sizes="(min-width: 1024px) 60vw, 100vw"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        ) : null}

                        <section aria-labelledby="about-heading">
                            <h2
                                id="about-heading"
                                className="font-poster text-4xl"
                            >
                                About this event
                            </h2>
                            <p className="text-foreground-muted mt-3 max-w-prose leading-relaxed whitespace-pre-line">
                                {event.description ??
                                    "More details about this event will be added soon."}
                            </p>
                        </section>

                        <section
                            id="location"
                            aria-labelledby="location-heading"
                        >
                            <h2
                                id="location-heading"
                                className="font-poster text-4xl"
                            >
                                Location
                            </h2>
                            <address className="text-foreground-muted mt-3 leading-relaxed not-italic">
                                <strong className="text-foreground">
                                    {event.venue}
                                </strong>
                                <br />
                                {event.location?.address ? (
                                    <>
                                        {event.location.address}
                                        <br />
                                    </>
                                ) : null}
                                {event.area}, {siteConfig.city},{" "}
                                {siteConfig.country}
                            </address>

                            {/* The Leaflet map goes here once we decide. It should link to `directionsUrl`. */}

                            <div className="mt-5">
                                {event.location ? (
                                    <EventMap
                                        key={`${event.location.lat}-${event.location.lng}`}
                                        lat={event.location.lat}
                                        lng={event.location.lng}
                                        venue={event.venue}
                                        directionsUrl={directionsUrl}
                                    />
                                ) : null}
                            </div>
                        </section>
                    </div>

                    <aside
                        aria-labelledby="details-heading"
                        className="bg-surface-muted rounded-xl p-6 lg:sticky lg:top-24"
                    >
                        <h2
                            id="details-heading"
                            className="font-display text-lg font-bold"
                        >
                            Event details
                        </h2>

                        <dl className="mt-5 space-y-5">
                            <div className="relative pl-8.5">
                                <dt className="text-foreground-muted text-sm">
                                    <Icon
                                        name="calendar"
                                        size={22}
                                        className="text-interactive absolute top-0.5 left-0"
                                    />
                                    Starts
                                </dt>
                                <dd className="font-semibold">
                                    <time dateTime={event.startDate}>
                                        {startsAt}
                                    </time>
                                </dd>
                                {endsAt && event.endDate ? (
                                    <dd className="text-foreground-muted text-sm">
                                        Ends{" "}
                                        <time dateTime={event.endDate}>
                                            {endsAt}
                                        </time>
                                    </dd>
                                ) : null}
                            </div>

                            <div className="relative pl-8.5">
                                <dt className="text-foreground-muted text-sm">
                                    <Icon
                                        name="map-pin"
                                        size={22}
                                        className="text-interactive absolute top-0.5 left-0"
                                    />
                                    Where
                                </dt>
                                <dd className="font-semibold">{event.venue}</dd>
                                <dd className="text-foreground-muted text-sm">
                                    {event.area}, {siteConfig.city}
                                </dd>
                            </div>

                            <div className="relative pl-8.5">
                                <dt className="text-foreground-muted text-sm">
                                    <Icon
                                        name="ticket"
                                        size={22}
                                        className="text-interactive absolute top-0.5 left-0"
                                    />
                                    Price
                                </dt>
                                <dd className="font-semibold">
                                    {event.priceLabel}
                                </dd>
                            </div>
                        </dl>

                        <div className="border-border mt-6 flex items-center gap-3 border-t pt-5">
                            <ButtonLink href={directionsUrl} fullWidth>
                                Get directions
                            </ButtonLink>
                            <FavoriteButton
                                eventId={event.id}
                                eventTitle={event.title}
                            />
                        </div>
                    </aside>
                </div>
            </Container>
            <Suspense fallback={<EventsGridSkeleton count={3} />}>
                <RelatedEvents category={event.category} excludeId={event.id} />
            </Suspense>
        </>
    );
}

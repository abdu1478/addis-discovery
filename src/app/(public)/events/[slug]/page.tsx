import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { AppImage } from "@/components/ui/AppImage";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import FavoriteButton from "@/features/events/components/favorite-button";
import { findCategoryByName } from "@/features/events/lib/categories";
import {
    getEventBySlug,
    getEventSlugs,
} from "@/features/events/queries/get-event-by-slug";
import { formatDate } from "@/lib/formatDate";
import { googleMapsDirectionsUrl } from "@/lib/map";
import { buildPageMetadata } from "@/lib/metadata";
import { eventJsonLd } from "@/lib/structured-data";
import { EventMap } from "@/features/map/components/EventMap";
import { Suspense } from "react";
import { EventsGridSkeleton } from "@/features/events/components/EventCardSkeleton";
import { RelatedEvents } from "@/features/events/components/RelatedEvents";

type Props = {
    params: Promise<{ slug: string }>;
    slugs: string[];
};

const isSample = (id: string) => id.startsWith("sample-");

export async function generateStaticParams() {
    const slugs = await getEventSlugs();
    return slugs.map((slug: string) => ({ slug }));
}

export async function generateMetadata({
    params,
    slugs,
}: Props): Promise<Metadata> {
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
        noIndex: isSample(event.id), // sample events must not be indexed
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
    const startsAt = formatDate(new Date(event.startDate));
    const endsAt = event.endDate ? formatDate(new Date(event.endDate)) : null;
    const directionsUrl = googleMapsDirectionsUrl(
        event.location ?? `${event.venue}, ${event.area}, ${siteConfig.city}`,
    );

    return (
        <>
            {!isSample(event.id) ? <JsonLd data={eventJsonLd(event)} /> : null}

            <Container className="py-8 lg:py-12">
                <nav
                    aria-label="Breadcrumb"
                    className="text-foreground-muted mb-6 text-sm"
                >
                    <ol className="flex flex-wrap items-center gap-2">
                        <li>
                            <Link
                                href={routes.home}
                                className="hover:text-interactive-hover"
                            >
                                Home
                            </Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li>
                            <Link
                                href={routes.events}
                                className="hover:text-interactive-hover"
                            >
                                Events
                            </Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li
                            aria-current="page"
                            className="text-foreground font-semibold"
                        >
                            {event.title}
                        </li>
                    </ol>
                </nav>

                <header className="max-w-3xl">
                    <div className="flex items-center gap-3">
                        <Badge tone={category?.tone ?? "primary"}>
                            {event.category}
                        </Badge>
                        {isSample(event.id) ? (
                            <Badge tone="neutral">Sample event</Badge>
                        ) : null}
                    </div>
                    <h1 className="font-display text-heading mt-4 font-bold">
                        {event.title}
                    </h1>
                    <p className="text-foreground-muted mt-3 text-lg">
                        {event.venue} &middot; {event.area}, {siteConfig.city}
                    </p>
                </header>

                <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
                    <div className="space-y-10">
                        {event.image ? (
                            <div className="rounded-panel bg-surface-muted relative aspect-8/5 overflow-hidden">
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
                                className="font-display text-2xl font-bold"
                            >
                                About this event
                            </h2>
                            <p className="text-foreground-muted mt-3 max-w-prose leading-relaxed">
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
                                className="font-display text-2xl font-bold"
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
                        className="rounded-card bg-surface shadow-card p-6 lg:sticky lg:top-24"
                    >
                        <h2
                            id="details-heading"
                            className="font-display text-lg font-bold"
                        >
                            Event details
                        </h2>

                        <dl className="mt-5 space-y-5">
                            <div className="flex items-start gap-3">
                                <Icon
                                    name="calendar"
                                    size={22}
                                    className="text-interactive mt-0.5 shrink-0"
                                />
                                <div>
                                    <dt className="text-foreground-muted text-sm">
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
                            </div>

                            <div className="flex items-start gap-3">
                                <Icon
                                    name="map-pin"
                                    size={22}
                                    className="text-interactive mt-0.5 shrink-0"
                                />
                                <div>
                                    <dt className="text-foreground-muted text-sm">
                                        Where
                                    </dt>
                                    <dd className="font-semibold">
                                        {event.venue}
                                    </dd>
                                    <dd className="text-foreground-muted text-sm">
                                        {event.area}, {siteConfig.city}
                                    </dd>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Icon
                                    name="ticket"
                                    size={22}
                                    className="text-interactive mt-0.5 shrink-0"
                                />
                                <div>
                                    <dt className="text-foreground-muted text-sm">
                                        Price
                                    </dt>
                                    <dd className="font-semibold">
                                        {event.priceLabel}
                                    </dd>
                                </div>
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

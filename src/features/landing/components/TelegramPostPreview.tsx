import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { getUpcomingEvents } from "@/features/events/queries/get-upcoming-events";
import { formatDate } from "@/lib/formatDate";

/** Shows what a channel post looks like: short details and a link to the full page. */
export async function TelegramPostPreview() {
    const event = (await getUpcomingEvents())?.[0];

    if (!event) return null;

    const host = new URL(siteConfig.url).host;

    return (
        <div
            role="img"
            aria-label="Example of an event post in the Telegram channel, with the date, place, price and a link to the full details"
            className="text-ink-900 shadow-pop mx-auto w-full max-w-sm rounded-3xl rounded-bl-md bg-white p-5"
        >
            <p className="text-secondary-700 text-sm font-bold">
                {siteConfig.name}
            </p>
            <p className="font-display mt-3 text-xl font-bold">{event.title}</p>
            <p className="text-ink-700 mt-2 text-sm leading-relaxed">
                {formatDate(new Date(event.startDate))}
                <br />
                {event.venue}, {event.area}
                <br />
                {event.priceLabel}
            </p>
            <p className="text-primary-700 mt-3 text-sm font-semibold break-all">
                {host}
                {routes.events}/{event.slug}
            </p>
        </div>
    );
}

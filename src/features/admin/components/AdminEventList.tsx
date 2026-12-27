import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { adminEventRoute, routes } from "@/config/routes";
import { formatDate } from "@/lib/formatDate";
import type { AdminEvent } from "../queries/get-admin-events";
import { StatusButton } from "./StatusButton";

interface AdminEventListProps {
    heading: string;
    emptyText: string;
    events: AdminEvent[];
}

export function AdminEventList({
    heading,
    emptyText,
    events,
}: AdminEventListProps) {
    const now = new Date();

    return (
        <section className="mt-10">
            <h2 className="font-display text-2xl font-bold">
                {heading} ({events.length})
            </h2>
            {events.length === 0 ? (
                <p className="text-foreground-muted mt-3">{emptyText}</p>
            ) : (
                <ul className="divide-border rounded-card bg-surface shadow-card mt-4 divide-y">
                    {events.map((event) => (
                        <li
                            key={event.id}
                            className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="font-semibold">
                                        {event.status === "published" ? (
                                            <Link
                                                href={`${routes.events}/${event.slug}`}
                                                className="hover:text-interactive-hover underline"
                                            >
                                                {event.title}
                                            </Link>
                                        ) : (
                                            event.title
                                        )}
                                    </h3>
                                    {new Date(
                                        event.ends_at ?? event.starts_at,
                                    ) < now ? (
                                        <Badge>Past</Badge>
                                    ) : null}
                                    {event.is_sample ? (
                                        <Badge>Sample</Badge>
                                    ) : null}
                                </div>
                                <p className="text-foreground-muted mt-1 text-sm">
                                    {formatDate(new Date(event.starts_at))}{" "}
                                    &middot; {event.venue}, {event.area}
                                </p>
                            </div>
                            <div className="flex shrink-0 gap-2">
                                <ButtonLink
                                    href={adminEventRoute(event.id)}
                                    variant="ghost"
                                    size="sm"
                                >
                                    Edit
                                    <span className="sr-only">
                                        {" "}
                                        {event.title}
                                    </span>
                                </ButtonLink>
                                <StatusButton
                                    id={event.id}
                                    title={event.title}
                                    status={event.status}
                                />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

import { Badge } from "@/components/ui/Badge";
import { organizerPreviewRows } from "../data/organizer";

/** A static picture of the organizer dashboard. Announced to screen readers as a single image. */
export function OrganizerPreview() {
    return (
        <div
            role="img"
            aria-label="Preview of the organizer dashboard, showing three events with their status and tickets left"
            className="rounded-panel text-ink-900 shadow-pop bg-white p-5 sm:p-7"
        >
            <p className="font-display text-xl font-bold">Your events</p>
            <ul className="divide-border mt-5 divide-y">
                {organizerPreviewRows.map((row) => (
                    <li
                        key={row.title}
                        className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4"
                    >
                        <div>
                            <p className="font-semibold">{row.title}</p>
                            <p className="text-ink-600 mt-0.5 text-sm">
                                {row.detail}
                            </p>
                        </div>
                        <Badge tone={row.statusTone}>{row.status}</Badge>
                    </li>
                ))}
            </ul>
        </div>
    );
}

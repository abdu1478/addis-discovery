import { Badge } from "@/components/ui/Badge";
import { organizerPreviewRows } from "../data/organizer";

/** A static picture of the organizer dashboard. Announced to screen readers as a single image. */
export function OrganizerPreview() {
  return (
    <div
      role="img"
      aria-label="Preview of the organizer dashboard, showing three events with their status and tickets left"
      className="rounded-panel bg-white p-5 text-ink-900 shadow-pop sm:p-7"
    >
      <p className="font-display text-xl font-bold">Your events</p>
      <ul className="mt-5 divide-y divide-border">
        {organizerPreviewRows.map((row) => (
          <li key={row.title} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4">
            <div>
              <p className="font-semibold">{row.title}</p>
              <p className="mt-0.5 text-sm text-ink-600">{row.detail}</p>
            </div>
            <Badge tone={row.statusTone}>{row.status}</Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}

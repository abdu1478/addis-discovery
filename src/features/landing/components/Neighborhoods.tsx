import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionIds } from "@/config/navigation";
import { eventsRoute } from "@/config/routes";
import { neighborhoods } from "../data/neighborhoods";

export function Neighborhoods() {
  return (
    <Section id={sectionIds.neighborhoods} tone="base">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <SectionHeading
          sectionId={sectionIds.neighborhoods}
          title="Events in every corner of Addis Ababa"
          description="From Bole and Kazanchis to Piassa, Sarbet and Megenagna, find something close to where you live, work or meet friends."
        />
        <ul className="flex flex-wrap content-start gap-3">
          {neighborhoods.map((area) => (
            <li key={area.slug}>
              <Link
                href={eventsRoute.byArea(area.name)}
                aria-label={`Events in ${area.name}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong bg-surface px-5 font-semibold transition-colors hover:border-interactive hover:bg-interactive-subtle hover:text-interactive-hover"
              >
                <Icon name="map-pin" size={18} className="text-secondary-600" />
                {area.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

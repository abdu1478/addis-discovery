import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionIds } from "@/config/navigation";
import { valueProps } from "../data/value-props";
import { ValuePropItem } from "./ValuePropItem";

export function ValueProps() {
  return (
    <Section id={sectionIds.why} tone="surface">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <SectionHeading
          sectionId={sectionIds.why}
          title="One place to find what’s on in Addis Ababa"
          description="Stop piecing together plans from channels, posters and group chats. Addis Discovery brings the city’s events together so you can decide quickly and go."
        />
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {valueProps.map((item) => (
            <li key={item.id}>
              <ValuePropItem item={item} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

import { LogoMark } from "@/components/layout/LogoMark";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionIds } from "@/config/navigation";
import { routes } from "@/config/routes";

export function FinalCta() {
  return (
    <Section id={sectionIds.getStarted} tone="primary" className="relative overflow-hidden">
      <LogoMark className="pointer-events-none absolute -right-20 -top-20 size-96 opacity-20" />
      <div className="relative">
        <SectionHeading
          sectionId={sectionIds.getStarted}
          align="center"
          tone="inverse"
          title="Find something to do in Addis Ababa tonight"
          description="Browse events by date, category and neighborhood, or list your own for free."
        />
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href={routes.events} variant="accent" size="lg">
            Browse events
          </ButtonLink>
          <ButtonLink href={routes.submitEvent} variant="inverse" size="lg">
            List your event
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}

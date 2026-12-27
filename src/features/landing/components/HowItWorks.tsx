import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionIds } from "@/config/navigation";
import { processSteps } from "../data/how-it-works";
import { StepItem } from "./StepItem";

export function HowItWorks() {
  return (
    <Section id={sectionIds.howItWorks} tone="surface">
      <SectionHeading
        sectionId={sectionIds.howItWorks}
        title="From scrolling to showing up in three steps"
        description="Planning a night out, a weekend with family or a day of learning takes a few taps."
      />
      <ol role="list" className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {processSteps.map((step) => (
          <StepItem key={step.number} step={step} />
        ))}
      </ol>
    </Section>
  );
}

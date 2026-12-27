import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionIds } from "@/config/navigation";
import { faqItems } from "../data/faq";
import { FaqDisclosure } from "./FaqDisclosure";

export function Faq() {
    return (
        <Section id={sectionIds.faq} tone="base">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <SectionHeading
                    sectionId={sectionIds.faq}
                    title="Questions about Addis Discovery"
                    description="Short answers about listing events, tickets and what we cover."
                />
                <div className="border-border border-t">
                    {faqItems.map((item) => (
                        <FaqDisclosure key={item.question} item={item} />
                    ))}
                </div>
            </div>
        </Section>
    );
}

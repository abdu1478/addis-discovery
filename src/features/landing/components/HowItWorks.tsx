import { Container } from "@/components/ui/Container";
import { sectionIds } from "@/config/navigation";
import { headingId } from "@/lib/ids";
import { processSteps } from "../data/how-it-works";
import { StepItem } from "./StepItem";

export function HowItWorks() {
    return (
        <section
            id={sectionIds.howItWorks}
            aria-labelledby={headingId(sectionIds.howItWorks)}
            className="bg-surface pb-16 sm:pb-20 lg:pb-28"
        >
            <Container>
                <h2 id={headingId(sectionIds.howItWorks)} className="sr-only">
                    How it works
                </h2>
                <ol
                    role="list"
                    className="grid overflow-hidden rounded-3xl md:grid-cols-3"
                >
                    {processSteps.map((step) => (
                        <StepItem key={step.number} step={step} />
                    ))}
                </ol>
            </Container>
        </section>
    );
}

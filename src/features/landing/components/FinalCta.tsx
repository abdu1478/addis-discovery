import { Sunrise } from "@/components/scene/Sunrise";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { sectionIds } from "@/config/navigation";
import { routes } from "@/config/routes";
import { headingId } from "@/lib/ids";

export function FinalCta() {
    return (
        <section
            id={sectionIds.getStarted}
            aria-labelledby={headingId(sectionIds.getStarted)}
            className="relative h-[46rem] overflow-hidden"
        >
            <Sunrise />
            <Container className="relative pt-16 lg:pt-20">
                <h2
                    id={headingId(sectionIds.getStarted)}
                    className="font-poster text-billboard"
                >
                    Find your next <br />
                    day out
                </h2>
                <div className="mt-7 flex flex-wrap gap-3">
                    <ButtonLink href={routes.events} size="lg">
                        Browse events
                    </ButtonLink>
                    <ButtonLink
                        href={routes.submitEvent}
                        variant="inverse"
                        size="lg"
                    >
                        List your event
                    </ButtonLink>
                </div>
            </Container>
        </section>
    );
}

import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionIds } from "@/config/navigation";
import { routes } from "@/config/routes";
import { organizerBenefits } from "../data/organizer";
import { OrganizerPreview } from "./OrganizerPreview";

export function OrganizerCta() {
    return (
        <Section id={sectionIds.organizers} tone="inverse">
            <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
                <div>
                    <SectionHeading
                        sectionId={sectionIds.organizers}
                        tone="inverse"
                        title="Bring your event to people across Addis Ababa"
                        description="Whether you run a monthly meetup, a venue or a festival, Addis Discovery puts your event in front of people looking for something to do."
                    />

                    <ul className="mt-8 space-y-4">
                        {organizerBenefits.map((benefit) => (
                            <li
                                key={benefit}
                                className="flex items-start gap-3 text-lg"
                            >
                                <span className="bg-accent-400 text-ink-900 mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full">
                                    <Icon
                                        name="check"
                                        size={16}
                                        strokeWidth={2.5}
                                    />
                                </span>
                                <span>{benefit}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                        <ButtonLink
                            href={routes.submitEvent}
                            variant="accent"
                            size="lg"
                        >
                            List your event
                        </ButtonLink>
                    </div>
                </div>

                <OrganizerPreview />
            </div>
        </Section>
    );
}

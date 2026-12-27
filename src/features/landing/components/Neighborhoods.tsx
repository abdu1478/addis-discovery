import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionIds } from "@/config/navigation";
import { neighborhoods } from "../data/neighborhoods";
import { MinibusRoute } from "./MinibusRoute";

export function Neighborhoods() {
    return (
        <Section
            id={sectionIds.neighborhoods}
            tone="surface"
            className="overflow-x-clip"
        >
            <SectionHeading
                sectionId={sectionIds.neighborhoods}
                title="Hop off where something’s on"
                description="Pick a stop to see the events around it."
            />
            <MinibusRoute stops={neighborhoods} />
        </Section>
    );
}

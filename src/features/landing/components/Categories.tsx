import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { toneStyles } from "@/components/ui/tone";
import { sectionIds } from "@/config/navigation";
import { eventsRoute } from "@/config/routes";
import { eventCategories } from "@/features/events/data/categories";
import { cn } from "@/lib/cn";
import { CategoryWall } from "./CategoryWall";

export function Categories() {
    return (
        <Section id={sectionIds.categories} tone="base">
            <SectionHeading
                sectionId={sectionIds.categories}
                title="What are you in the mood for?"
                size="small"
            />
            <CategoryWall>
                {eventCategories.map((category) => (
                    <li key={category.slug} data-ink>
                        <Link
                            href={eventsRoute.byCategory(category.name)}
                            className="group font-poster text-wall hover:text-interactive inline-flex items-center gap-3 py-1 transition-colors lg:gap-5"
                        >
                            <span
                                className={cn(
                                    "inline-flex size-[0.8em] shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:-rotate-12",
                                    toneStyles[category.tone].solid,
                                )}
                            >
                                <Icon
                                    name={category.icon}
                                    size={24}
                                    className="size-[0.45em]"
                                />
                            </span>
                            {category.name}
                        </Link>
                    </li>
                ))}
            </CategoryWall>
        </Section>
    );
}

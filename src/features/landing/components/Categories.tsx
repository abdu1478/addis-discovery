import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionIds } from "@/config/navigation";
import { eventsRoute } from "@/config/routes";
import { CategoryCard } from "@/features/events/components/CategoryCard";
import { eventCategories } from "@/features/events/data/categories";
import { cn } from "@/lib/cn";

export function Categories() {
  return (
    <Section id={sectionIds.categories} tone="muted">
      <SectionHeading
        sectionId={sectionIds.categories}
        title="Browse events by what you love"
        description="From live music to coffee culture and tech meetups, pick a category and see what is coming up in Addis Ababa."
      />

      <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
        {eventCategories.map((category, index) => {
          const isFeatured = index === 0;

          return (
            <li
              key={category.slug}
              className={cn(isFeatured && "col-span-2 lg:row-span-2")}
            >
              <CategoryCard
                category={category}
                href={eventsRoute.byCategory(category.name)}
                featured={isFeatured}
              />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

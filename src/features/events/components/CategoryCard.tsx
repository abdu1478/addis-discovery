import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { toneStyles } from "@/components/ui/tone";
import { cn } from "@/lib/cn";
import type { EventCategory } from "../types/category";

interface CategoryCardProps {
  category: EventCategory;
  href: string;
  /** Larger version used once per grid to give it a focal point. */
  featured?: boolean;
}

export function CategoryCard({ category, href, featured = false }: CategoryCardProps) {
  const tone = toneStyles[category.tone];

  return (
    <Link
      href={href}
      className={cn(
        "flex h-full flex-col justify-between overflow-hidden rounded-card p-5 transition-shadow duration-300 hover:shadow-card-hover sm:p-6",
        tone.soft,
        featured ? "min-h-64 lg:min-h-full" : "min-h-40",
      )}
    >
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-full",
          tone.icon,
          featured ? "size-14" : "size-11",
        )}
      >
        <Icon name={category.icon} size={featured ? 28 : 22} />
      </span>
      <span className="mt-8 block">
        <span
          className={cn(
            "block font-display font-bold leading-tight",
            featured ? "text-3xl" : "text-lg",
          )}
        >
          {category.name}
        </span>
        <span
          className={cn(
            "mt-1.5 block leading-snug opacity-85",
            featured ? "max-w-xs text-base" : "text-sm",
          )}
        >
          {category.blurb}
        </span>
      </span>
    </Link>
  );
}

import { Icon } from "@/components/ui/Icon";
import type { FaqItem } from "../types";

/** Native <details> element: keyboard accessible and works without JavaScript. */
export function FaqDisclosure({ item }: { item: FaqItem }) {
    return (
        <details className="group border-border border-b">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-lg font-bold sm:text-xl">
                    {item.question}
                </h3>
                <span
                    aria-hidden="true"
                    className="bg-surface-muted inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-open:rotate-180"
                >
                    <Icon name="chevron-down" size={20} />
                </span>
            </summary>
            <p className="text-foreground-muted pr-12 pb-6 leading-relaxed">
                {item.answer}
            </p>
        </details>
    );
}

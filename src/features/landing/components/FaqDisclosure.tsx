import { Icon } from "@/components/ui/Icon";
import type { FaqItem } from "../types";

/** Native <details> element: keyboard accessible and works without JavaScript. */
export function FaqDisclosure({ item }: { item: FaqItem }) {
  return (
    <details className="group border-b border-border">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
        <h3 className="font-display text-lg font-bold sm:text-xl">{item.question}</h3>
        <span
          aria-hidden="true"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-muted transition-transform duration-200 group-open:rotate-180"
        >
          <Icon name="chevron-down" size={20} />
        </span>
      </summary>
      <p className="pb-6 pr-12 leading-relaxed text-foreground-muted">{item.answer}</p>
    </details>
  );
}

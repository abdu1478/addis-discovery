import { Icon } from "@/components/ui/Icon";
import { toneStyles } from "@/components/ui/tone";
import { cn } from "@/lib/cn";
import type { ValueProp } from "../types";

export function ValuePropItem({ item }: { item: ValueProp }) {
  const tone = toneStyles[item.tone];

  return (
    <div className={cn("border-t-4 pt-6", tone.bar)}>
      <span className={cn("inline-flex size-12 items-center justify-center rounded-2xl", tone.soft)}>
        <Icon name={item.icon} size={24} />
      </span>
      <h3 className="mt-5 font-display text-xl font-bold">{item.title}</h3>
      <p className="mt-2 leading-relaxed text-foreground-muted">{item.description}</p>
    </div>
  );
}

import { Icon } from "@/components/ui/Icon";
import { toneStyles } from "@/components/ui/tone";
import { cn } from "@/lib/cn";
import type { ProcessStep } from "../types";

export function StepItem({ step }: { step: ProcessStep }) {
  const tone = toneStyles[step.tone];

  return (
    <li className={cn("border-t-4 pt-6", tone.bar)}>
      <div className="flex items-center justify-between">
        <span
          aria-hidden="true"
          className={cn("font-display text-6xl font-extrabold leading-none", tone.text)}
        >
          {step.number}
        </span>
        <span className={cn("inline-flex size-12 items-center justify-center rounded-2xl", tone.soft)}>
          <Icon name={step.icon} size={24} />
        </span>
      </div>
      <h3 className="mt-6 font-display text-2xl font-bold">{step.title}</h3>
      <p className="mt-2 leading-relaxed text-foreground-muted">{step.description}</p>
    </li>
  );
}

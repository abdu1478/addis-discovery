import { Icon } from "@/components/ui/Icon";
import { toneStyles } from "@/components/ui/tone";
import { cn } from "@/lib/cn";
import type { ProcessStep } from "../types";

export function StepItem({ step }: { step: ProcessStep }) {
    return (
        <li
            className={cn(
                "flex min-h-72 flex-col justify-between p-7 lg:p-9",
                toneStyles[step.tone].solid,
            )}
        >
            <Icon name={step.icon} size={44} />
            <div>
                <h3 className="font-poster text-5xl">{step.title}</h3>
                <p className="mt-3 max-w-xs text-lg leading-snug">
                    {step.description}
                </p>
            </div>
        </li>
    );
}

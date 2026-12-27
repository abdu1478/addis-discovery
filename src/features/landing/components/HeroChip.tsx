import { Icon, type IconName } from "@/components/ui/Icon";
import { toneStyles, type Tone } from "@/components/ui/tone";
import { cn } from "@/lib/cn";

interface HeroChipProps {
  icon: IconName;
  tone: Tone;
  title: string;
  subtitle: string;
  className?: string;
}

/** Small floating card that hints at what the app does. Purely decorative. */
export function HeroChip({ icon, tone, title, subtitle, className }: HeroChipProps) {
  return (
    <div className={cn("flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-pop", className)}>
      <span
        className={cn(
          "inline-flex size-11 shrink-0 items-center justify-center rounded-xl",
          toneStyles[tone].soft,
        )}
      >
        <Icon name={icon} size={22} />
      </span>
      <span className="text-left">
        <span className="block text-sm font-bold text-ink-900">{title}</span>
        <span className="block text-xs text-ink-600">{subtitle}</span>
      </span>
    </div>
  );
}

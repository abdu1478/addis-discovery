import { AppImage } from "@/components/ui/AppImage";
import { HeroChip } from "./HeroChip";

/**
 * The memorable moment of the page: the city's name in Ge'ez script, large and quiet,
 * behind an illustration of Addis Ababa at dusk.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md motion-safe:animate-bloom [--motion-delay:200ms] lg:max-w-none">
      <p
        aria-hidden="true"
        lang="am"
        className="pointer-events-none absolute -left-4 -top-14 z-0 select-none font-geez text-[clamp(6rem,17vw,13rem)] font-black leading-[0.82] text-primary-100 sm:-left-10 sm:-top-20"
      >
        አዲስ
        <br />
        አበባ
      </p>

      <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-[2.25rem] rounded-tr-[7rem] bg-ink-900 shadow-pop">
        <AppImage
          src="/images/hero-addis.svg"
          alt="Illustration of the Addis Ababa skyline at sunset, with the Entoto hills, a flowering jacaranda tree and festive bunting"
          fill
          preload
          sizes="(min-width: 1024px) 45vw, 90vw"
          className="object-cover"
        />
      </div>

      <div aria-hidden="true">
        <HeroChip
          icon="music"
          tone="primary"
          title="Sunset jazz"
          subtitle="Friday, Bole"
          className="absolute -left-2 bottom-28 z-20 motion-safe:animate-drift sm:-left-8"
        />
        <HeroChip
          icon="calendar"
          tone="secondary"
          title="Added to your calendar"
          subtitle="Saturday, 10:00 AM"
          className="absolute -right-2 top-24 z-20 motion-safe:animate-drift [--motion-delay:-3.5s] sm:-right-6"
        />
      </div>
    </div>
  );
}

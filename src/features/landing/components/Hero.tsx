import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { siteConfig } from "@/config/site";
import { heroHighlights } from "../data/hero";
import { HeroSearch } from "./HeroSearch";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-28 lg:pt-20"
    >
      <Container className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="relative z-10">
          <Badge tone="primary" className="motion-safe:animate-rise">
            <Icon name="map-pin" size={16} />
            {siteConfig.city}, {siteConfig.country}
          </Badge>

          <h1
            id="hero-heading"
            className="mt-6 text-display font-extrabold motion-safe:animate-rise [--motion-delay:80ms]"
          >
            Discover what’s happening in Addis Ababa
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-muted motion-safe:animate-rise [--motion-delay:160ms] sm:text-xl">
            Concerts, art shows, coffee festivals, tech meetups and community events from Bole to
            Piassa, all in one place and free to browse.
          </p>

          <div className="motion-safe:animate-rise [--motion-delay:240ms]">
            <HeroSearch />
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-foreground-muted motion-safe:animate-rise [--motion-delay:320ms]">
            {heroHighlights.map((item) => (
              <li key={item.label} className="inline-flex items-center gap-2">
                <Icon name={item.icon} size={18} className="text-secondary-600" />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}

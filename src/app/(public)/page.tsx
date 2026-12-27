import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { Categories } from "@/features/landing/components/Categories";
import { Faq } from "@/features/landing/components/Faq";
import { FeaturedEvents } from "@/features/landing/components/FeaturedEvents";
import { FinalCta } from "@/features/landing/components/FinalCta";
import { Hero } from "@/features/landing/components/Hero";
import { HowItWorks } from "@/features/landing/components/HowItWorks";
import { Neighborhoods } from "@/features/landing/components/Neighborhoods";
import { OrganizerCta } from "@/features/landing/components/OrganizerCta";
import { TelegramCta } from "@/features/landing/components/TelegramCta";
import { ValueProps } from "@/features/landing/components/ValueProps";
import { getFeaturedEvents } from "@/features/events/queries/get-featured-events";
import { faqItems } from "@/features/landing/data/faq";
import { buildPageMetadata } from "@/lib/metadata";
import { faqJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: siteConfig.seo.homeTitle,
  description: siteConfig.description,
  path: routes.home,
  absoluteTitle: true,
});

export default function HomePage() {
  const featuredEvents = getFeaturedEvents(6);

  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd(), faqJsonLd(faqItems)]} />
      <Hero />
      <ValueProps />
      <FeaturedEvents events={featuredEvents} />
      <Categories />
      <Neighborhoods />
      <HowItWorks />
      <OrganizerCta />
      <TelegramCta />
      <Faq />
      <FinalCta />
    </>
  );
}

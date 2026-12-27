import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetadataInput {
  title: string;
  description: string;
  /** Path of the page, for example "/". Used for the canonical URL and Open Graph URL. */
  path: string;
  /** Use the title exactly as written instead of adding the site name. */
  absoluteTitle?: boolean;
  noIndex?: boolean;
}

/**
 * Builds consistent metadata for a page.
 * A page's `openGraph` replaces the parent's completely, so every Open Graph field is set here.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.ogLocale,
      title: socialTitle,
      description,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

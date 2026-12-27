import type { MetadataRoute } from "next";
import { brand } from "@/config/brand";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    lang: siteConfig.language,
    background_color: brand.backgroundColor,
    theme_color: brand.themeColor,
    categories: ["events", "entertainment", "lifestyle"],
    // Add 192x192 and 512x512 PNG icons before promoting installation as a PWA.
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}

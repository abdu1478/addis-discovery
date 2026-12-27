import { siteConfig } from "@/config/site";

/** Turns a path such as "/events" into a full URL on the production domain. */
export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized === "/" ? "" : normalized}`;
}

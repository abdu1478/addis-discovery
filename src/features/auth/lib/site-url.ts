import { headers } from "next/headers";
import { siteConfig } from "@/config/site";

/**
 * The origin the visitor is on: http://localhost:3000 in development, your real domain in production.
 * Supabase only redirects to URLs on its allow-list, so a forged Host header cannot send people elsewhere.
 */
export async function getRequestOrigin(): Promise<string> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  if (!host) return siteConfig.url;

  const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (isLocal ? "http" : "https");
  return `${protocol}://${host}`;
}

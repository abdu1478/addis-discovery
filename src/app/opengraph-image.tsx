import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated at build time, so there is no image file to maintain. Shown when the link is shared. */
export default function OpengraphImage() {
  const { colors } = brand;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#ffffff",
          background: `linear-gradient(135deg, ${colors.primary700} 0%, ${colors.ink900} 100%)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 22, height: 22, borderRadius: 22, background: colors.accent400 }} />
            <div style={{ width: 22, height: 22, borderRadius: 22, background: colors.secondary500 }} />
            <div style={{ width: 22, height: 22, borderRadius: 22, background: "#ffffff" }} />
          </div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>{siteConfig.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>
            {`What’s happening in ${siteConfig.city}`}
          </div>
          <div style={{ fontSize: 34, color: "#e3def0", maxWidth: 900 }}>
            Concerts, art, coffee festivals and community events, all in one place.
          </div>
        </div>

        <div style={{ display: "flex", height: 12, width: "100%", borderRadius: 12, background: colors.accent400 }} />
      </div>
    ),
    { ...size },
  );
}

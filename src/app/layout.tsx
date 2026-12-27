import type { Metadata, Viewport } from "next";
import {
    Bricolage_Grotesque,
    Figtree,
    Noto_Sans_Ethiopic,
} from "next/font/google";
import type { ReactNode } from "react";
import { brand } from "@/config/brand";
import { siteConfig } from "@/config/site";
import "./globals.css";
import "leaflet/dist/leaflet.css";

const display = Bricolage_Grotesque({
    subsets: ["latin"],
    axes: ["opsz", "wdth"],
    variable: "--font-bricolage",
    display: "swap",
});

const body = Figtree({
    subsets: ["latin"],
    variable: "--font-figtree",
    display: "swap",
});

// Only downloaded by browsers when a page actually contains Amharic (Ethiopic) characters.
const ethiopic = Noto_Sans_Ethiopic({
    subsets: ["ethiopic"],
    weight: ["400", "700", "900"],
    variable: "--font-noto-ethiopic",
    display: "swap",
    preload: false,
});

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.url),
    applicationName: siteConfig.name,
    title: {
        default: siteConfig.seo.homeTitle,
        template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    keywords: [...siteConfig.seo.keywords],
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "events",
    formatDetection: { telephone: false },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: brand.themeColor,
    colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html
            lang={siteConfig.language}
            className={`${display.variable} ${body.variable} ${ethiopic.variable}`}
        >
            <body className="bg-background text-foreground min-h-dvh font-sans antialiased">
                {children}
            </body>
        </html>
    );
}

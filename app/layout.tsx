import "leaflet/dist/leaflet.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Header from "@/components/Header";
import VisitCounter from "@/components/VisitCounter";
import { siteUrl } from "@/lib/site";
import { SavedCafesProvider } from "@/components/SavedCafesProvider";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-funnel-display" });
const body = Funnel_Sans({ subsets: ["latin"], variable: "--font-funnel-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Cafés in Chennai to study, work or meet | BrewMap", template: "%s | BrewMap" },
  description: "Find cafés in Chennai by area or mood, from filter coffee to places to study or work. See them on one map, with directions and opening hours where they’re listed.",
  openGraph: {
    title: "Cafés in Chennai to study, work or meet | BrewMap",
    description: "Find cafés in Chennai by area or mood, from filter coffee to places to study or work. See them on one map, with directions and opening hours where they’re listed.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  other: { "page-type": "software", "site-kind": "software" },
};

export const viewport: Viewport = { themeColor: "#1b1815", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-type="software" data-radius="soft" data-buttons="solid" className={`${display.variable} ${body.variable}`}>
      <body>
        <SavedCafesProvider>
          <Header />
          <div id="main-content">{children}</div>
          <footer className="footer">
            <nav aria-label="Footer">
              <Link href="/discover">Discover</Link>
              <Link href="/explore">Explore</Link>
              <Link href="/saved">Saved</Link>
              <Link href="/#about">About the listings</Link>
            </nav>
            <p>Photos are stand-ins from Unsplash and do not show the cafés themselves. Maps © OpenStreetMap contributors, © CARTO. Unchecked listings from Overture Maps.</p>
          </footer>
        </SavedCafesProvider>
        <VisitCounter />
      </body>
    </html>
  );
}

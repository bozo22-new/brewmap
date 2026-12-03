import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import { SavedCafesProvider } from "@/components/SavedCafesProvider";

export const metadata: Metadata = {
  title: "BrewMap — Chennai café guide",
  description: "Search café listings across Chennai, compare neighbourhoods and amenities, and save places for later.",
  openGraph: {
    title: "BrewMap — Chennai café guide",
    description: "Search café listings across Chennai, compare neighbourhoods and amenities, and save places for later.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  other: { "page-type": "software", "site-kind": "software" },
};

export const viewport: Viewport = { themeColor: "#1b1815", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-type="software" data-radius="soft" data-buttons="solid">
      <body>
        <SavedCafesProvider>
          <Header />
          <div id="main-content">{children}</div>
          <footer className="footer">
            <div className="footer-brand">brewmap<span>.</span></div>
            <p>Representative café photographs via Unsplash.</p>
            <span>Chennai, India</span>
          </footer>
        </SavedCafesProvider>
      </body>
    </html>
  );
}

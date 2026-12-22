import type { Metadata } from "next";
import type { ReactNode } from "react";

// The list lives in each visitor's browser, so there is nothing here for a search engine.
export const metadata: Metadata = { title: "Saved cafés", robots: { index: false } };

export default function SavedLayout({ children }: { children: ReactNode }) {
  return children;
}

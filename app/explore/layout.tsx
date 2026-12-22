import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Explore cafés in Chennai",
  description: "Search Chennai’s cafés by name, neighbourhood or mood, and see them all on one map.",
};

export default function ExploreLayout({ children }: { children: ReactNode }) {
  return children;
}

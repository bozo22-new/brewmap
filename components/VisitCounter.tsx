"use client";

import { Analytics } from "@vercel/analytics/next";
import type { BeforeSendEvent } from "@vercel/analytics/next";

// What someone types in the search box is kept out of the visit counts.
function withoutSearch(event: BeforeSendEvent) {
  const url = new URL(event.url);
  url.searchParams.delete("q");
  return { ...event, url: url.toString() };
}

export default function VisitCounter() {
  return <Analytics beforeSend={withoutSearch} />;
}

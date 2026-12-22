"use client";

import { useSyncExternalStore } from "react";

const subscribe = (update: () => void) => {
  const timer = setInterval(update, 10_000);
  return () => clearInterval(timer);
};

// Minutes since 1970, or 0 while the server renders, because its pages are built long before anyone visits.
export function useNow() {
  return useSyncExternalStore(subscribe, () => Math.floor(Date.now() / 60_000), () => 0);
}

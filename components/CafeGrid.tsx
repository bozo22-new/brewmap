"use client";

import type { Cafe } from "@/lib/cafes";
import CafeCard from "@/components/CafeCard";
import { useSavedCafes } from "@/components/SavedCafesProvider";

export default function CafeGrid({ items }: { items: { cafe: Cafe; distance?: string }[] }) {
  const { isSaved, toggleSaved } = useSavedCafes();
  return (
    <div className="cafe-grid">
      {items.map(({ cafe, distance }) => (
        <CafeCard key={cafe.id} cafe={cafe} distance={distance} saved={isSaved(cafe.id)} onSave={() => toggleSaved(cafe.id)} />
      ))}
    </div>
  );
}

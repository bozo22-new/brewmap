"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import type { Cafe } from "@/lib/cafes";
import { LISTS } from "@/lib/saved";
import { useSavedCafes } from "@/components/SavedCafesProvider";

export const LAST_SEARCH = "brewmap:last-search";

// Leads back to the search the visitor came from, or to the full list.
export function BackToResults() {
  const [search, setSearch] = useState("");
  useEffect(() => {
    try {
      setSearch(sessionStorage.getItem(LAST_SEARCH) ?? "");
    } catch {
      // Storage can be blocked; the full list is still a good place to land.
    }
  }, []);

  return (
    <Link href={search ? `/explore?${search}` : "/explore"} className="back-link">
      <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" /> {search ? "Back to results" : "All cafés"}
    </Link>
  );
}

type CafeListsProps = { cafe: Pick<Cafe, "id" | "name">; change?: (update: () => void) => void };

export function CafeLists({ cafe, change = (update) => update() }: CafeListsProps) {
  const { saved, toggle } = useSavedCafes();

  return (
    <div className="chip-row" role="group" aria-label={`Lists for ${cafe.name}`}>
      {LISTS.map(({ id, label }) => (
        <button key={id} type="button" className="chip" aria-pressed={Boolean(saved[cafe.id]?.lists.includes(id))} onClick={() => change(() => toggle(cafe.id, id))}>{label}</button>
      ))}
    </div>
  );
}

export function CafeNote({ id }: { id: string }) {
  const { saved, kept, note } = useSavedCafes();

  return (
    <label className="cafe-note">
      Your note
      <textarea rows={3} maxLength={500} value={saved[id]?.note ?? ""} onChange={(event) => note(id, event.target.value)} aria-describedby="note-kept" />
      <small id="note-kept">{kept ? "Kept in this browser. Only you can see it." : "This browser isn’t letting us keep notes, so it’ll go when you close the page."}</small>
    </label>
  );
}

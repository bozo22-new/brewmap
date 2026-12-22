"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Bookmark } from "lucide-react";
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

export function SaveCafe({ id }: { id: string }) {
  const { isSaved, toggleSaved } = useSavedCafes();
  const saved = isSaved(id);

  return (
    <button className={`button-secondary save-detail${saved ? " is-saved" : ""}`} type="button" onClick={() => toggleSaved(id)} aria-pressed={saved}>
      <Bookmark size={18} strokeWidth={1.5} aria-hidden="true" />{saved ? "Saved" : "Save café"}
    </button>
  );
}

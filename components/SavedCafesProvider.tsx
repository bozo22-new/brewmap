"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { readSaved, setNote, toggleList } from "@/lib/saved";
import type { ListId, SavedCafes } from "@/lib/saved";

const STORAGE_KEY = "brewmap:lists";
const EARLIER_KEY = "brewmap:saved-cafes";

type SavedCafesContextValue = {
  saved: SavedCafes;
  // False when the browser refuses to store anything, so lists last only until the page closes.
  kept: boolean;
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  toggle: (id: string, list: ListId) => void;
  note: (id: string, text: string) => void;
};

const SavedCafesContext = createContext<SavedCafesContextValue | null>(null);

export function SavedCafesProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<SavedCafes>({});
  const [kept, setKept] = useState(true);
  const latest = useRef(saved);

  const show = useCallback((next: SavedCafes) => {
    latest.current = next;
    setSaved(next);
  }, []);

  useEffect(() => {
    const load = () => {
      try {
        show(readSaved(localStorage.getItem(STORAGE_KEY), localStorage.getItem(EARLIER_KEY)));
      } catch {
        setKept(false);
      }
    };
    load();

    const syncFromOtherTab = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) load();
    };
    window.addEventListener("storage", syncFromOtherTab);
    return () => window.removeEventListener("storage", syncFromOtherTab);
  }, [show]);

  const value = useMemo(() => {
    const save = (next: SavedCafes) => {
      show(next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setKept(true);
      } catch {
        setKept(false);
      }
    };
    const toggle = (id: string, list: ListId) => save(toggleList(latest.current, id, list));
    return {
      saved,
      kept,
      isSaved: (id: string) => Boolean(saved[id]?.lists.includes("want")),
      toggleSaved: (id: string) => toggle(id, "want"),
      toggle,
      note: (id: string, text: string) => save(setNote(latest.current, id, text)),
    };
  }, [saved, kept, show]);

  return <SavedCafesContext.Provider value={value}>{children}</SavedCafesContext.Provider>;
}

export function useSavedCafes() {
  const context = useContext(SavedCafesContext);
  if (!context) throw new Error("useSavedCafes must be used inside SavedCafesProvider");
  return context;
}

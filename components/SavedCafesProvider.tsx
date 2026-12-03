"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

const STORAGE_KEY = "brewmap:saved-cafes";

type SavedCafesContextValue = {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
};

const SavedCafesContext = createContext<SavedCafesContextValue | null>(null);

export function SavedCafesProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.every((id) => typeof id === "string")) {
          setSavedIds(parsed);
        }
      }
    } catch {
      // Ignore malformed or unavailable local storage and start with an empty list.
    }

    const syncFromOtherTab = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      try {
        const parsed: unknown = event.newValue ? JSON.parse(event.newValue) : [];
        if (Array.isArray(parsed) && parsed.every((id) => typeof id === "string")) {
          setSavedIds(parsed);
        }
      } catch {
        setSavedIds([]);
      }
    };

    window.addEventListener("storage", syncFromOtherTab);
    return () => window.removeEventListener("storage", syncFromOtherTab);
  }, []);

  const toggleSaved = useCallback((id: string) => {
    setSavedIds((current) => {
      const next = current.includes(id)
        ? current.filter((savedId) => savedId !== id)
        : [...current, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // The UI still updates for this session if storage is unavailable.
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ savedIds, isSaved: (id: string) => savedIds.includes(id), toggleSaved }),
    [savedIds, toggleSaved]
  );

  return <SavedCafesContext.Provider value={value}>{children}</SavedCafesContext.Provider>;
}

export function useSavedCafes() {
  const context = useContext(SavedCafesContext);
  if (!context) throw new Error("useSavedCafes must be used inside SavedCafesProvider");
  return context;
}

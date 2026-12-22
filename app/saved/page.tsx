"use client";

import Link from "next/link";
import { useState } from "react";
import { flushSync } from "react-dom";
import { cafes } from "@/lib/cafes";
import { LISTS } from "@/lib/saved";
import type { ListId } from "@/lib/saved";
import { CafeLists } from "@/components/CafeActions";
import CafeCard from "@/components/CafeCard";
import { useSavedCafes } from "@/components/SavedCafesProvider";
import Tumbler from "@/components/Tumbler";

// Lets the remaining cards slide into the gap; browsers without view transitions just update.
function withTransition(update: () => void) {
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return update();
  document.startViewTransition(() => flushSync(update));
}

export default function Saved() {
  const { saved, kept, isSaved, toggleSaved } = useSavedCafes();
  const [list, setList] = useState<ListId>();
  const all = Object.keys(saved).flatMap((id) => cafes.find((cafe) => cafe.id === id) ?? []);
  const inList = (id: ListId) => all.filter((cafe) => saved[cafe.id].lists.includes(id));
  const shown = list ? inList(list) : all;

  return (
    <main className="saved-page">
      <h1>Saved cafés</h1>
      {all.length > 0 ? (
        <>
          <p className="area-intro">{kept ? "Your lists and notes are kept in this browser, and only you can see them." : "This browser isn’t letting us keep your lists, so they’ll go when you close the page."}</p>
          <div className="chip-row saved-lists" role="group" aria-label="Lists">
            <button type="button" className="chip" aria-pressed={!list} onClick={() => setList(undefined)}>All {all.length}</button>
            {LISTS.map(({ id, title }) => (
              <button key={id} type="button" className="chip" aria-pressed={list === id} onClick={() => setList(id)}>{title} {inList(id).length}</button>
            ))}
          </div>
          {shown.length > 0 ? (
            <div className="saved-grid">
              {shown.map((cafe) => (
                <div key={cafe.id} className="saved-item" style={{ viewTransitionName: `cafe-${cafe.id}` }}>
                  <CafeCard cafe={cafe} saved={isSaved(cafe.id)} onSave={() => withTransition(() => toggleSaved(cafe.id))} />
                  <CafeLists cafe={cafe} change={withTransition} />
                  {saved[cafe.id].note && <p className="saved-note">{saved[cafe.id].note}</p>}
                </div>
              ))}
            </div>
          ) : (
            <p className="saved-empty">Nothing in this list yet. Add a café with the buttons under its card, or on its own page.</p>
          )}
        </>
      ) : (
        <div className="empty-state">
          <Tumbler size={40} />
          <h2>Nothing saved yet</h2>
          <p>Tap the bookmark on any café to add it to Want to visit. Once you’ve been, mark it as visited and leave yourself a note.</p>
          <Link href="/discover" className="button-primary">Find cafés</Link>
        </div>
      )}
    </main>
  );
}

"use client";

import Link from "next/link";
import { flushSync } from "react-dom";
import { cafes } from "@/lib/cafes";
import CafeCard from "@/components/CafeCard";
import { useSavedCafes } from "@/components/SavedCafesProvider";
import Tumbler from "@/components/Tumbler";

// Lets the remaining cards slide into the gap; browsers without view transitions just update.
function withTransition(update: () => void) {
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return update();
  document.startViewTransition(() => flushSync(update));
}

export default function Saved() {
  const { savedIds, isSaved, toggleSaved } = useSavedCafes();
  const savedCafes = savedIds.map((id) => cafes.find((cafe) => cafe.id === id)).filter((cafe): cafe is (typeof cafes)[number] => Boolean(cafe));

  return (
    <main className="saved-page">
      <div className="page-heading">
        <h1>Saved cafés</h1>
        {savedCafes.length > 0 && (
          <button className="quiet-button" type="button" onClick={() => withTransition(() => savedCafes.forEach((cafe) => toggleSaved(cafe.id)))}>
            Clear all {savedCafes.length}
          </button>
        )}
      </div>

      {savedCafes.length > 0 ? (
        <div className="saved-grid">
          {savedCafes.map((cafe) => (
            <div key={cafe.id} style={{ viewTransitionName: `cafe-${cafe.id}` }}>
              <CafeCard cafe={cafe} saved={isSaved(cafe.id)} onSave={() => withTransition(() => toggleSaved(cafe.id))} />
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Tumbler size={40} />
          <h2>Nothing saved yet</h2>
          <p>Tap the bookmark on any café and it will be kept here, in this browser.</p>
          <Link href="/explore" className="button-primary">Find cafés</Link>
        </div>
      )}
    </main>
  );
}

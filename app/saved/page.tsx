"use client";

import Link from "next/link";
import { Bookmark, Coffee, Compass, Trash2 } from "lucide-react";
import { cafes } from "@/lib/cafes";
import CafeCard from "@/components/CafeCard";
import { useSavedCafes } from "@/components/SavedCafesProvider";

export default function Saved() {
  const { savedIds, isSaved, toggleSaved } = useSavedCafes();
  const savedCafes = savedIds.map((id) => cafes.find((cafe) => cafe.id === id)).filter((cafe): cafe is (typeof cafes)[number] => Boolean(cafe));

  return (
    <main className="saved-page">
      <div className="eyebrow">Your saved places</div>
      <div className="saved-heading-row" data-enter>
        <div>
          <h1>Saved <em>cafés.</em></h1>
          <p className="saved-subtitle">Places you have bookmarked for later.</p>
        </div>
        {savedCafes.length > 0 && (
          <button className="clear-saved-button" onClick={() => savedCafes.forEach((cafe) => toggleSaved(cafe.id))}>
            <Trash2 size={14} /> Clear saved
          </button>
        )}
      </div>

      {savedCafes.length > 0 ? (
        <>
          <div className="saved-summary"><Bookmark size={14} /> {savedCafes.length} {savedCafes.length === 1 ? "café" : "cafés"} saved</div>
          <div className="cafe-grid saved-grid">
            {savedCafes.map((cafe) => (
              <CafeCard key={cafe.id} cafe={cafe} saved={isSaved(cafe.id)} onSave={() => toggleSaved(cafe.id)} />
            ))}
          </div>
        </>
      ) : (
        <div className="saved-empty">
          <div className="saved-empty-icon"><Coffee size={25} /></div>
          <h2>0 cafés saved</h2>
          <p>Bookmark a café from the guide and it will appear here.</p>
          <Link href="/explore" className="header-cta"><Compass size={16} /> Find cafés <span>↗</span></Link>
        </div>
      )}
    </main>
  );
}

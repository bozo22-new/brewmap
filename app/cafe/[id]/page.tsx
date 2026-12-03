"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Bookmark, Clock3, MapPin, Star, Trees, Volume2, Wifi, Zap } from "lucide-react";
import { cafes } from "@/lib/cafes";
import { useSavedCafes } from "@/components/SavedCafesProvider";

const amenityIcons = { wifi: Wifi, outlets: Zap, quiet: Volume2, outdoor: Trees };

export default function CafeDetail() {
  const { id } = useParams<{ id: string }>();
  const { isSaved, toggleSaved } = useSavedCafes();
  const cafe = cafes.find((item) => item.id === id);

  if (!cafe) return <main className="not-found"><h1>Café listing not found</h1><Link href="/explore">Find cafés in Chennai</Link></main>;

  const amenities = [
    ["wifi", "Wi-Fi", cafe.wifi],
    ["outlets", "Power outlets", cafe.outlets],
    ["quiet", "Quiet atmosphere", cafe.quiet],
    ["outdoor", "Outdoor seating", cafe.outdoor],
  ] as const;

  return (
    <main className="detail-page">
      <Link href="/explore" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Back to cafés</Link>
      <section className="detail-hero" aria-labelledby="cafe-title">
        <div className="detail-overlay" data-enter>
          <span>{cafe.area} · Chennai</span>
          <h1 id="cafe-title">{cafe.name}</h1>
        </div>
        <img src={cafe.image} alt="" />
      </section>

      <div className="detail-columns">
        <section aria-label={`${cafe.name} details`}>
          <div className="detail-stats">
            {cafe.rating !== "—" && <span><Star size={15} fill="currentColor" aria-hidden="true" />{cafe.rating}<small>({cafe.reviews.toLocaleString("en-IN")} public reviews snapshot)</small></span>}
            <span>{cafe.price === "—" ? "Price not listed" : `${cafe.price} · Price range`}</span>
            <span><MapPin size={14} aria-hidden="true" />{cafe.area}, Chennai</span>
          </div>

          <h2>About this café</h2>
          <p className="detail-copy">{cafe.description}</p>

          <h2>Listed amenities</h2>
          <div className="amenities">
            {amenities.map(([key, label, available]) => {
              const Icon = amenityIcons[key];
              return <div className={`amenity${available ? " available" : ""}`} key={key}><Icon size={17} aria-hidden="true" />{label}<span>{available ? "Listed" : "Not listed"}</span></div>;
            })}
          </div>

          <h2>Listing notes</h2>
          <p className="demo-note">Venue information and amenities come from public listings. Details marked “not listed” have not been verified. The café photograph is representative and may not show this venue.</p>
        </section>

        <aside className="visit-card" aria-label="Plan a visit">
          <div className="eyebrow">Plan a visit</div>
          <h3>Directions to {cafe.name}</h3>
          <p>{cafe.area}, Chennai</p>
          <a className="directions-button" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.mapsQuery)}`} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a>
          <div className="visit-foot"><Clock3 size={15} aria-hidden="true" /> Check current opening hours before visiting.</div>
          <button className={`save-detail${isSaved(cafe.id) ? " is-saved" : ""}`} type="button" onClick={() => toggleSaved(cafe.id)} aria-pressed={isSaved(cafe.id)}><Bookmark size={16} fill={isSaved(cafe.id) ? "currentColor" : "none"} aria-hidden="true" />{isSaved(cafe.id) ? "Saved café" : "Save café"}</button>
        </aside>
      </div>
    </main>
  );
}

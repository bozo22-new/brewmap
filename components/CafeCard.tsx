"use client";

import Link from "next/link";
import { Bookmark, MapPin, Star, Wifi } from "lucide-react";
import type { Cafe } from "@/lib/cafes";

type CafeCardProps = { cafe: Cafe; saved: boolean; onSave: () => void; onSelect?: (id: string) => void; selected?: boolean };

export default function CafeCard({ cafe, saved, onSave, onSelect, selected = false }: CafeCardProps) {
  return (
    <article className={`cafe-card${selected ? " is-selected" : ""}`} onMouseEnter={() => onSelect?.(cafe.id)} onFocus={() => onSelect?.(cafe.id)}>
      <Link href={`/cafe/${cafe.id}`} className="cafe-image-wrap" aria-label={`View ${cafe.name}`}>
        <img src={cafe.image} alt="" className="cafe-image" loading="lazy" />
      </Link>
      <button className={`save-button${saved ? " is-saved" : ""}`} type="button" onClick={onSave} aria-label={saved ? `Remove ${cafe.name} from saved cafés` : `Save ${cafe.name}`} aria-pressed={saved}>
        <Bookmark size={18} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
      </button>
      <div className="cafe-info">
        <div className="cafe-title-row">
          <Link href={`/cafe/${cafe.id}`} className="cafe-name">{cafe.name}</Link>
          {cafe.rating !== "—" && <span className="rating"><Star size={14} fill="currentColor" aria-hidden="true" />{cafe.rating}</span>}
        </div>
        <div className="cafe-meta">
          <MapPin size={14} aria-hidden="true" />
          <span>{cafe.area}</span>
          <span className="meta-sep" aria-hidden="true">·</span>
          <span>{cafe.price !== "—" ? cafe.price : "Price not listed"}</span>
        </div>
        <div className="cafe-foot">
          <span className="facility">{cafe.wifi ? <><Wifi size={14} aria-hidden="true" /> Wi-Fi listed</> : "Details vary by listing"}</span>
          <Link href={`/cafe/${cafe.id}`} className="view-link">View café <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </article>
  );
}

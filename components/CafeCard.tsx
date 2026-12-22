"use client";

import Link from "next/link";
import { Bookmark, Star } from "lucide-react";
import type { Cafe } from "@/lib/cafes";
import CafePicture from "@/components/CafePicture";
import { OpenStatus } from "@/components/OpeningHours";

type CafeCardProps = { cafe: Cafe; saved: boolean; onSave: () => void; onSelect?: (id: string) => void; selected?: boolean; distance?: string };

export default function CafeCard({ cafe, saved, onSave, onSelect, selected = false, distance }: CafeCardProps) {
  const details = [...cafe.tags, ...(cafe.wifi ? ["Wi-Fi"] : []), ...(cafe.unchecked ? ["not checked yet"] : [])].join(", ");

  return (
    <article className={`cafe-card${selected ? " is-selected" : ""}`} onMouseEnter={() => onSelect?.(cafe.id)} onFocus={() => onSelect?.(cafe.id)}>
      <div className="cafe-image-wrap">
        <CafePicture cafe={cafe} />
      </div>
      <button className={`save-button${saved ? " is-saved" : ""}`} type="button" onClick={onSave} aria-label={saved ? `Remove ${cafe.name} from saved cafés` : `Save ${cafe.name}`} aria-pressed={saved}>
        <Bookmark size={18} strokeWidth={1.5} aria-hidden="true" />
      </button>
      <div className="cafe-info">
        <Link href={`/cafe/${cafe.id}`} className="cafe-name">{cafe.name}</Link>
        <div className="cafe-meta">
          <span>{cafe.area}</span>
          {distance && <span>{distance} away</span>}
          {cafe.rating !== "—" && <span className="rating"><Star size={13} fill="currentColor" aria-hidden="true" /><span className="sr-only">Rated </span>{cafe.rating}</span>}
          {cafe.price !== "—" && <span>{cafe.price}</span>}
          {cafe.hours && <OpenStatus hours={cafe.hours} />}
        </div>
        <p className="cafe-tags">{details}</p>
      </div>
    </article>
  );
}

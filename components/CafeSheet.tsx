"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { Bookmark, X } from "lucide-react";
import type { Cafe } from "@/lib/cafes";
import CafePicture from "@/components/CafePicture";
import { OpenStatus } from "@/components/OpeningHours";
import { useSavedCafes } from "@/components/SavedCafesProvider";

// On phones, the café picked on a map slides up from the bottom. The map behind it keeps working.
export default function CafeSheet({ cafe, onClose }: { cafe?: Cafe; onClose: () => void }) {
  const { isSaved, toggleSaved } = useSavedCafes();
  const sheet = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; y: number; time: number; moving: boolean }>(undefined);
  // The last café stays in place while the sheet slides away.
  const [shown, setShown] = useState(cafe);
  if (cafe && cafe !== shown) setShown(cafe);
  const open = Boolean(cafe);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    sheet.current?.focus({ preventScroll: true });
    return () => opener?.focus({ preventScroll: true });
  }, [open]);

  function move(event: PointerEvent) {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    const distance = event.clientY - start.y;
    if (!start.moving && Math.abs(distance) < 8) return;
    // Capturing the pointer also stops the drag from ending as a tap on a link.
    if (!start.moving) sheet.current!.setPointerCapture(event.pointerId);
    start.moving = true;
    sheet.current!.style.transition = "none";
    sheet.current!.style.transform = `translateY(${distance > 0 ? distance : distance * 0.15}px)`;
  }

  function release(event: PointerEvent) {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    drag.current = undefined;
    sheet.current!.style.transition = "";
    sheet.current!.style.transform = "";
    const distance = event.clientY - start.y;
    const flicked = distance > 16 && distance / (event.timeStamp - start.time) > 0.4;
    if (event.type === "pointerup" && start.moving && (distance > 80 || flicked)) onClose();
  }

  return createPortal(
    <div
      ref={sheet}
      className="cafe-sheet"
      data-open={open}
      inert={!open}
      role="dialog"
      aria-label={shown?.name}
      tabIndex={-1}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      onPointerDown={(event) => {
        if (!drag.current) drag.current = { id: event.pointerId, y: event.clientY, time: event.timeStamp, moving: false };
      }}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
      onDragStart={(event) => event.preventDefault()}
    >
      {shown && (
        <>
          <div className="sheet-cafe">
            <div className="sheet-picture" key={shown.id}><CafePicture cafe={shown} /></div>
            <div>
              <strong>{shown.name}</strong>
              <div className="cafe-meta">
                <span>{shown.area}</span>
                {shown.hours && <OpenStatus hours={shown.hours} />}
              </div>
              <p className="cafe-tags">{[...shown.tags, ...(shown.unchecked ? ["not checked yet"] : [])].join(", ")}</p>
            </div>
            <button type="button" className="sheet-close" onClick={onClose} aria-label="Close"><X size={20} strokeWidth={1.5} aria-hidden="true" /></button>
          </div>
          <div className="sheet-actions">
            <Link className="button-primary" href={`/cafe/${shown.id}`}>View café</Link>
            <a className="button-secondary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shown.mapsQuery)}`} target="_blank" rel="noreferrer">Directions</a>
            <button type="button" className={`button-secondary sheet-save${isSaved(shown.id) ? " is-saved" : ""}`} onClick={() => toggleSaved(shown.id)} aria-label={`Want to visit ${shown.name}`} aria-pressed={isSaved(shown.id)}>
              <Bookmark size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </div>,
    document.body
  );
}

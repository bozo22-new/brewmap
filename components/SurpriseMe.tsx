"use client";

import { useRef, useState } from "react";
import { Shuffle } from "lucide-react";
import { cafes } from "@/lib/cafes";
import type { Cafe } from "@/lib/cafes";
import { openStatus } from "@/lib/hours";
import { formatDistance, kilometres, knownPlace, locate, pickNear } from "@/lib/location";
import CafeCard from "@/components/CafeCard";
import { useSavedCafes } from "@/components/SavedCafesProvider";

export default function SurpriseMe() {
  const { isSaved, toggleSaved } = useSavedCafes();
  const [pick, setPick] = useState<{ cafe: Cafe; distance?: string }>();
  const [message, setMessage] = useState("One café that’s open right now, near you if you share your location.");
  const [looking, setLooking] = useState(false);
  const asked = useRef(false);
  const shown = useRef<string[]>([]);

  async function surprise() {
    let here = knownPlace();
    if (!here && !asked.current) {
      asked.current = true;
      setLooking(true);
      // Without a location the pick comes from the whole city, which the message below says.
      here = await locate().catch(() => undefined);
      setLooking(false);
    }

    const now = Math.floor(Date.now() / 60_000);
    const open = cafes.filter((cafe) => cafe.hours && openStatus(cafe.hours, now).open);
    if (open.every((cafe) => shown.current.includes(cafe.name))) shown.current = shown.current.slice(-1);
    const cafe = pickNear(open, here, shown.current);
    if (!cafe) {
      setPick(undefined);
      setMessage("None of the cafés with listed hours are open right now. Try again in the morning.");
      return;
    }
    shown.current.push(cafe.name);
    const { latitude, longitude } = cafe;
    setPick({ cafe, distance: here && latitude != null && longitude != null ? formatDistance(kilometres(here, { latitude, longitude })) : undefined });
    setMessage(here ? "Open now and close to you, going by its listed hours." : "Open now, from anywhere in Chennai, because we don’t have your location.");
  }

  return (
    <section className="surprise" aria-labelledby="surprise-title">
      <h2 id="surprise-title">Can’t decide?</h2>
      <div aria-live="polite">
        <p>{message}</p>
        {pick && (
          <div className="surprise-result" key={pick.cafe.id}>
            <CafeCard cafe={pick.cafe} distance={pick.distance} saved={isSaved(pick.cafe.id)} onSave={() => toggleSaved(pick.cafe.id)} />
          </div>
        )}
      </div>
      <button type="button" className="button-primary" onClick={surprise} disabled={looking}>
        <Shuffle size={18} strokeWidth={1.5} aria-hidden="true" />
        {looking ? "Finding you…" : pick ? "Pick another" : "Surprise me"}
      </button>
    </section>
  );
}

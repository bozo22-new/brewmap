"use client";

import { useState } from "react";
import { LocateFixed } from "lucide-react";
import { locate } from "@/lib/location";
import type { Place } from "@/lib/location";

type NearMeButtonProps = { active?: boolean; onFound: (place: Place) => void; onOff?: () => void; onProblem: (message: string) => void };

export default function NearMeButton({ active, onFound, onOff, onProblem }: NearMeButtonProps) {
  const [looking, setLooking] = useState(false);

  async function toggle() {
    onProblem("");
    if (active) return onOff?.();
    setLooking(true);
    try {
      onFound(await locate());
    } catch (error) {
      onProblem((error as Error).message);
    } finally {
      setLooking(false);
    }
  }

  return (
    <button type="button" className="chip near-me" onClick={toggle} disabled={looking} aria-pressed={active}>
      <LocateFixed size={16} strokeWidth={1.5} aria-hidden="true" />
      {looking ? "Finding you…" : "Near me"}
    </button>
  );
}

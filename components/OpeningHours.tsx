"use client";

import { formatWeek, openStatus } from "@/lib/hours";
import type { Hours } from "@/lib/hours";
import { useNow } from "@/lib/useNow";

// Blank until the page is running in the browser, where the time is known.
export function OpenStatus({ hours }: { hours: Hours }) {
  const now = useNow();
  if (!now) return null;
  const { open, label } = openStatus(hours, now);
  return <span className={open ? "open-status is-open" : "open-status"}>{label}</span>;
}

export default function OpeningHours({ hours }: { hours: Hours }) {
  return (
    <div className="opening-hours">
      <OpenStatus hours={hours} />
      <dl>
        {formatWeek(hours).map(({ day, time }) => (
          <div key={day}><dt>{day}</dt><dd>{time}</dd></div>
        ))}
      </dl>
      <p>Listed hours, checked in December 2026. They can change on holidays.</p>
    </div>
  );
}

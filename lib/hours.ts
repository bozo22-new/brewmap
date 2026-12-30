// One entry for every day, or seven from Monday to Sunday; null means that day is not listed and "" that it is a day off.
// "11:00-02:00" runs past midnight and "00:00-00:00" is all day.
export type Hours = string | (string | null)[];

const DAY = 24 * 60;
const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

function periods(hours: Hours, day: number) {
  const entry = typeof hours === "string" ? hours : hours[(day + 7) % 7];
  return (entry ? entry.split(",") : []).map((period) => {
    const [opens, closes] = period.split("-").map(toMinutes);
    return { opens, closes: closes <= opens ? closes + DAY : closes };
  });
}

// Opening hours as schema.org wants them. A day off opens and closes at 00:00; a day that isn't listed is left out.
export function hoursForSearch(hours: Hours) {
  return DAY_NAMES.flatMap((dayOfWeek, day) => {
    const entry = typeof hours === "string" ? hours : hours[day];
    if (entry == null) return [];
    return (entry || "00:00-00:00").split(",").map((period) => {
      const [opens, closes] = period.split("-");
      return { "@type": "OpeningHoursSpecification", dayOfWeek, opens, closes: entry && opens === closes ? "23:59" : closes };
    });
  });
}

function formatTime(minutes: number) {
  const hour = Math.floor(minutes / 60) % 24;
  const rest = minutes % 60;
  return `${hour % 12 || 12}${rest ? `:${String(rest).padStart(2, "0")}` : ""} ${hour < 12 ? "am" : "pm"}`;
}

function formatDay(hours: Hours, day: number) {
  if (hours[day] === "") return "Closed";
  return periods(hours, day)
    .map(({ opens, closes }) => (closes - opens === DAY ? "Open 24 hours" : `${formatTime(opens)} to ${formatTime(closes)}`))
    .join(", ") || "Not listed";
}

export function formatWeek(hours: Hours) {
  if (typeof hours === "string") return [{ day: "Every day", time: formatDay(hours, 0) }];
  return DAY_NAMES.map((day, index) => ({ day, time: formatDay(hours, index) }));
}

// Takes minutes since 1970 and answers in Chennai time, wherever the visitor is.
export function openStatus(hours: Hours, now: number) {
  const local = now + 330;
  const minute = local % DAY;
  // 1 January 1970 was a Thursday.
  const today = (Math.floor(local / DAY) + 3) % 7;

  const current =
    periods(hours, today).find(({ opens, closes }) => minute >= opens && minute < closes) ??
    periods(hours, today - 1).find(({ closes }) => minute + DAY < closes);
  if (current) {
    return { open: true, label: current.closes - current.opens === DAY ? "Open 24 hours" : `Open until ${formatTime(current.closes)}` };
  }

  const later = periods(hours, today).find(({ opens }) => opens > minute);
  return { open: false, label: later ? `Opens at ${formatTime(later.opens)}` : "Closed now" };
}

// Listed as open until at least 11:30 pm on all seven days.
export const openLate = (hours: Hours) => DAY_NAMES.every((_, day) => periods(hours, day).some(({ closes }) => closes >= DAY - 30));

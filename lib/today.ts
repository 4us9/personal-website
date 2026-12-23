import { useSyncExternalStore } from "react";
import { term, type Fact } from "@/content/site";

const DAY = 24 * 60 * 60 * 1000;
const subscribe = () => () => {};

// en-CA formats as YYYY-MM-DD, so dates compare as plain strings.
const readToday = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Regina",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

/** Today in Saskatchewan as YYYY-MM-DD, or null on the server and during hydration. */
export function useToday() {
  return useSyncExternalStore(subscribe, readToday, () => null);
}

/** The final-term fact for a date, or null once the term is over. */
export function termFact(today: string): Fact | null {
  const phase = term.phases.find(({ until }) => today <= until);
  if (!phase) return null;
  if ("text" in phase) return { before: phase.text, label: phase.label };

  const weeksIn = Math.floor((Date.parse(today) - Date.parse(phase.weeksFrom)) / (7 * DAY));
  return { before: term.before, count: phase.firstWeek + weeksIn, after: term.after, label: term.label };
}

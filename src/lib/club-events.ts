import { site } from "../data/site";
import type { Semester } from "./registration/semesters";

// Only confirmed dates belong here. Surf calls go out on WhatsApp.
export type ClubEvent = {
  kind: "cup" | "semester";
  date: string;
  dayLabel: string;
  timeLabel: string;
  title: string;
  detail: string;
  href?: string;
};

const day = (date: Date) => date.toISOString().slice(0, 10);
const atUTC = (iso: string) => new Date(`${iso}T00:00:00Z`);
function formatDay(iso: string) {
  return atUTC(iso).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
}

export function upcomingEvents({ term, now = new Date() }: { term: Semester | null; now?: Date }): ClubEvent[] {
  const today = day(now);
  const events: ClubEvent[] = [];
  const cup = site.cupVol2;
  if (cup.dateISO >= today)
    events.push({
      kind: "cup",
      date: cup.dateISO,
      dayLabel: formatDay(cup.dateISO),
      timeLabel: "From 12:00",
      title: `${cup.name} ${cup.edition}`,
      detail: "Heats, BBQ and a bonfire on the sand. Free for duckies.",
      href: "/sunset-duckies-cup-vol-2",
    });
  if (term?.endsOn && term.endsOn >= today)
    events.push({
      kind: "semester",
      date: term.endsOn,
      dayLabel: formatDay(term.endsOn),
      timeLabel: "Last day",
      title: `${term.label} ends`,
      detail: "Lifetime members don’t need to pay again.",
    });
  return events.sort((a, b) => a.date.localeCompare(b.date));
}

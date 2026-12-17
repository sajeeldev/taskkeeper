// Working hours (set on the UK clock, like the booking calendar) vs. the team's clock and the visitor's own.
// Pure (no imports) so it can be checked with plain Node (lib/hours.test.mts).

type Hours = { timeZone: string; open: number; close: number };

function parts(date: Date, timeZone?: string) {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hourCycle: "h23",
  });
  return Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
}

const minutes = (p: Record<string, string>) => Number(p.hour) * 60 + Number(p.minute);
/** The wall-clock reading as if it were UTC, in hours; the difference of two is their clocks' offset. */
const wall = (p: Record<string, string>) =>
  Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) / 3_600_000;

/** "9am", "2:30pm" from minutes since midnight (wraps past midnight). */
export function clock12(min: number) {
  min = ((Math.round(min) % 1440) + 1440) % 1440;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""}${h < 12 ? "am" : "pm"}`;
}

/** localTimeZone: the visitor's zone; omitted, the runtime's own zone is used. */
export function teamTime(date: Date, hours: Hours, teamTimeZone: string, localTimeZone?: string) {
  const uk = parts(date, hours.timeZone);
  const team = parts(date, teamTimeZone);
  const local = parts(date, localTimeZone);
  const h = Number(uk.hour);
  const weekday = uk.weekday !== "Sat" && uk.weekday !== "Sun";
  const open = weekday && h >= hours.open && h < hours.close;
  const next =
    !weekday || (uk.weekday === "Fri" && h >= hours.close)
      ? "on Monday"
      : h >= hours.close
        ? "tomorrow"
        : "today";
  const ukMinutes = minutes(uk);
  const localOffset = wall(local) - wall(uk);
  const localHours = `${clock12((hours.open + localOffset) * 60)}–${clock12((hours.close + localOffset) * 60)}`;
  return {
    uk: `${uk.hour}:${uk.minute}`,
    team: `${team.hour}:${team.minute}`,
    local: `${local.hour}:${local.minute}`,
    open,
    next,
    /** Minutes since midnight in the UK, for the hours timeline. */
    ukMinutes,
    /** Team clock minus UK clock, in hours (5 in UK winter, 4 in summer for Pakistan). */
    offset: wall(team) - wall(uk),
    /** Visitor's clock minus UK clock, in hours (may be negative or fractional). */
    localOffset,
    /** The working hours on the visitor's clock, e.g. "4am–12pm". */
    localHours,
    status: open
      ? "We’re at our desks right now"
      : `We’re back at ${hours.open}am UK time ${next} (${clock12((hours.open + localOffset) * 60)} your time)`,
  };
}

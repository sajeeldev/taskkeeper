// UK office hours vs. the team's clock. Pure (no imports) so it can be checked with plain Node.

type Hours = { timeZone: string; open: number; close: number };

function parts(date: Date, timeZone: string) {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hourCycle: "h23",
  });
  return Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
}

export function teamTime(date: Date, hours: Hours, teamTimeZone: string) {
  const uk = parts(date, hours.timeZone);
  const team = parts(date, teamTimeZone);
  const h = Number(uk.hour);
  const weekday = uk.weekday !== "Sat" && uk.weekday !== "Sun";
  const open = weekday && h >= hours.open && h < hours.close;
  const next =
    !weekday || (uk.weekday === "Fri" && h >= hours.close)
      ? "on Monday"
      : h >= hours.close
        ? "tomorrow"
        : "today";
  return {
    uk: `${uk.hour}:${uk.minute}`,
    team: `${team.hour}:${team.minute}`,
    open,
    status: open ? "We’re at our desks right now" : `We’re back at ${hours.open}am UK time ${next}`,
  };
}

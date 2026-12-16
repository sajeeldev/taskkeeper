"use client";

import { useSyncExternalStore } from "react";
import { teamTime } from "@/lib/hours";
import { site } from "@/content/site";

// Re-check every 20s; re-render only when the minute changes. null on the server (static HTML).
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 20000);
  return () => clearInterval(id);
};
const minuteNow = () => Math.floor(Date.now() / 60000);

/** Live UK, team and visitor times and open status, or null until the page runs in a browser. */
export function useTeamTime() {
  const minute = useSyncExternalStore(subscribe, minuteNow, () => null);
  return minute === null
    ? null
    : teamTime(new Date(minute * 60000), site.hours, site.team.timeZone);
}

/** Green pulsing dot while the team is at work. */
export function LiveDot() {
  return <span className={useTeamTime()?.open ? "dot on" : "dot"} />;
}

/** Short status for the hero's live line: "Team online now" / "Back at 9am UK time today". */
export function LiveShortStatus() {
  const t = useTeamTime();
  if (!t) return <>{site.hours.short}</>;
  return <>{t.open ? "Team online now" : `Back at ${site.hours.open}am UK time ${t.next}`}</>;
}

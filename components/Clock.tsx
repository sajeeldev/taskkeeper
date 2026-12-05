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

/** Live UK/team times and open status, or null until the page runs in a browser. */
export function useTeamTime() {
  const minute = useSyncExternalStore(subscribe, minuteNow, () => null);
  return minute === null
    ? null
    : teamTime(new Date(minute * 60000), site.hours, site.team.timeZone);
}

/** Live "HH:MM" for London ("uk") or the team's city ("team"). */
export function LiveTime({ zone }: { zone: "uk" | "team" }) {
  return <>{useTeamTime()?.[zone] ?? "--:--"}</>;
}

/** Green pulsing dot while the team is at work. */
export function LiveDot() {
  return <span className={useTeamTime()?.open ? "dot on" : "dot"} />;
}

/** Dot plus "We're at our desks right now" / "We're back at 9am…". */
export function LiveStatus() {
  const t = useTeamTime();
  return (
    <>
      <span className={t?.open ? "dot on" : "dot"} />
      <span>{t?.status ?? site.hours.label}</span>
    </>
  );
}

/** Short status for the hero pill: "Team online now" / "Back at 9am UK time today". */
export function LiveShortStatus() {
  const t = useTeamTime();
  if (!t) return <>{site.hours.label} time</>;
  return <>{t.open ? "Team online now" : `Back at ${site.hours.open}am UK time ${t.next}`}</>;
}

/** Live London and Karachi times plus open/closed status, as footer rows. */
export default function Clock() {
  const t = useTeamTime();
  return (
    <>
      <p>
        London <b>{t?.uk ?? "--:--"}</b>
      </p>
      <p>
        {site.team.city} <b>{t?.team ?? "--:--"}</b>
      </p>
      <p>{t?.status ?? site.hours.short}</p>
    </>
  );
}

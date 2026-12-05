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

/** Live London and Karachi times plus open/closed status, as footer rows. */
export default function Clock() {
  const minute = useSyncExternalStore(subscribe, minuteNow, () => null);
  const t =
    minute === null ? null : teamTime(new Date(minute * 60000), site.hours, site.team.timeZone);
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

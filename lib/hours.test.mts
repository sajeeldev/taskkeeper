// Self-check for lib/hours.ts. Run: npm run test:hours (excluded from the Next type check, like contact.test.mts).
import assert from "node:assert/strict";
import { clock12, teamTime } from "./hours.ts";

const hours = { timeZone: "Europe/London", open: 9, close: 17 };

assert.equal(clock12(9 * 60), "9am");
assert.equal(clock12(14.5 * 60), "2:30pm");
assert.equal(clock12(-60), "11pm");

// Tuesday 15 Dec 2026, 10:00 in London (GMT): open; Karachi +5, New York -5, Mumbai +5.5.
const tue = new Date("2026-12-15T10:00:00Z");
const ny = teamTime(tue, hours, "Asia/Karachi", "America/New_York");
assert.equal(ny.open, true);
assert.equal(ny.team, "15:00");
assert.equal(ny.local, "05:00");
assert.equal(ny.offset, 5);
assert.equal(ny.localOffset, -5);
assert.equal(ny.localHours, "4am–12pm");
assert.equal(teamTime(tue, hours, "Asia/Karachi", "Asia/Kolkata").localHours, "2:30pm–10:30pm");
assert.equal(teamTime(tue, hours, "Asia/Karachi", "Pacific/Auckland").localOffset, 13);

// British summer time: Karachi is 4 hours ahead.
assert.equal(
  teamTime(new Date("2026-07-14T10:00:00Z"), hours, "Asia/Karachi", "Europe/London").offset,
  4,
);

// Friday evening in London: back on Monday, shown in the visitor's time too.
const fri = teamTime(new Date("2026-12-18T18:00:00Z"), hours, "Asia/Karachi", "Asia/Dubai");
assert.equal(fri.open, false);
assert.equal(fri.status, "We’re back at 9am UK time on Monday (1pm your time)");

console.log("hours: all checks passed");

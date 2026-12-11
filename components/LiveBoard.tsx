"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { LiveDot, LiveTime } from "./Clock";
import { TickBox } from "./icons";
import { site } from "@/content/site";
import styles from "./LiveBoard.module.css";

type Tag = "Web" | "Sales" | "Leads" | "Meetings" | "Support" | "Admin";
type Task = [text: string, tag: Tag, day: string];
type Card = { id: number; task: Task; moved?: boolean };

const COLOUR: Record<Tag, string> = {
  Web: "#2DD4BF",
  Sales: "#5B8CFF",
  Leads: "#38BDF8",
  Meetings: "#A78BFA",
  Support: "#F5B947",
  Admin: "#3EE07F",
};

// Example tasks that cycle onto the board.
const POOL: Task[] = [
  ["Prepare Friday’s pipeline report", "Sales", "Fri"],
  ["Compare three courier quotes", "Admin", "Wed"],
  ["Send the weekly support summary", "Support", "Fri"],
  ["Qualify new leads against your criteria", "Sales", "Thu"],
  ["Confirm tomorrow’s booked meetings", "Meetings", "Today"],
  ["Research 40 dental practices in Leeds", "Leads", "Today"],
  ["Follow up Tuesday’s warm enquiries", "Sales", "Today"],
  ["Book discovery calls for next week", "Meetings", "Thu"],
  ["Reply to new support emails", "Support", "Today"],
  ["Update the CRM after today’s calls", "Admin", "Today"],
  ["Clear the inbox, flag what needs you", "Admin", "Today"],
  ["Verify contacts on the trade show list", "Leads", "Wed"],
  ["Write notes for Thursday’s meeting", "Meetings", "Thu"],
  ["Close resolved helpdesk tickets", "Support", "Today"],
  ["Publish the new services page", "Web", "Thu"],
  ["Connect the contact form to your inbox", "Web", "Today"],
  ["Design this week’s social posts", "Web", "Wed"],
];

let nextId = 0;
const cards = (tasks: Task[]): Card[] => tasks.map((task) => ({ id: nextId++, task }));

const START = {
  todo: cards([
    ["Verify contacts on the trade show list", "Leads", "Wed"],
    ["Write notes for Thursday’s meeting", "Meetings", "Thu"],
    ["Close resolved helpdesk tickets", "Support", "Today"],
  ]),
  doing: cards([
    ["Publish the new services page", "Web", "Thu"],
    ["Update the CRM after today’s calls", "Admin", "Today"],
  ]),
  done: cards([
    ["Book discovery calls for next week", "Meetings", "Thu"],
    ["Follow up Tuesday’s warm enquiries", "Sales", "Today"],
    ["Research 40 dental practices in Leeds", "Leads", "Today"],
  ]),
  doneCount: 23,
  pool: 0,
};
type Board = typeof START;

// One tick: first "doing" card is done, first "to do" card starts, a new task arrives.
function advance(b: Board): Board {
  const [finished, ...doing] = b.doing;
  const [started, ...todo] = b.todo;
  return {
    todo: [...todo, { id: nextId++, task: POOL[b.pool % POOL.length], moved: true }],
    doing: [...doing, { ...started, moved: true }],
    done: [{ ...finished, moved: true }, ...b.done].slice(0, 4),
    doneCount: b.doneCount + 1,
    pool: b.pool + 1,
  };
}

const COLUMNS = [
  { key: "todo", title: "Handed over" },
  { key: "doing", title: "In progress" },
  { key: "done", title: "Done this week" },
] as const;

/** Hero board: example tasks move to-do → doing → done every 2.6s while on screen. */
export default function LiveBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const [board, setBoard] = useState(START);

  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Tilted back at the top of the page, flat once scrolled 60% of a screen.
    let ticking = false;
    const tilt = () => {
      ticking = false;
      const p = Math.min(scrollY / (innerHeight * 0.6), 1);
      el.style.setProperty("--tilt", `${(16 * (1 - p)).toFixed(2)}deg`);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(tilt);
      }
    };
    tilt();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);

    // Loop only while the board is visible and the tab is in front.
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      timer = e.isIntersecting
        ? setInterval(() => !document.hidden && setBoard(advance), 2600)
        : undefined;
    });
    io.observe(el);

    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={styles.board}
      role="figure"
      aria-label="Example of a client task board: tasks move from handed over, to in progress, to done"
    >
      <div className={styles.top}>
        <div className={styles.title}>
          <Logo />
          Your board <span className="ex">Example</span>
        </div>
        <div className={styles.tabs} aria-hidden="true">
          <span className={styles.on}>This week</span>
          <span>Reports</span>
          <span>Team</span>
        </div>
        <div className={styles.live}>
          <LiveDot />
          London{" "}
          <b>
            <LiveTime zone="uk" />
          </b>
          <span className={styles.kar}>
            · {site.team.city}{" "}
            <b>
              <LiveTime zone="team" />
            </b>
          </span>
        </div>
      </div>
      <div className={styles.cols}>
        {COLUMNS.map(({ key, title }) => (
          <div key={key} className={styles.col} data-col={key}>
            <div className={styles.colHead}>
              <span>{title}</span>
              <b>{key === "done" ? board.doneCount : board[key].length}</b>
            </div>
            <ul>
              {board[key].map(({ id, task: [text, tag, day], moved }) => (
                <li
                  key={id}
                  className={[
                    styles.card,
                    key === "done" && styles.done,
                    moved && "enter",
                    moved && key === "done" && styles.fresh,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <TickBox />
                  <div>
                    <p>{text}</p>
                    <span className={styles.meta}>
                      <span
                        className={styles.tag}
                        style={{ "--c": COLOUR[tag] } as React.CSSProperties}
                      >
                        {tag}
                      </span>
                      <span>{day}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

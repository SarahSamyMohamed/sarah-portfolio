"use client";

import { useRef, useState } from "react";

type RoleItem = {
  company: string;
  summary: string;
  dates: string;
  startYear: number;
  endYear: number;
  tag: string;
};

const START_YEAR = 2020.75; // Oct 2020
const END_YEAR = 2027.0; // Jan 2027
const SPAN = END_YEAR - START_YEAR;
const TICKS = [2021, 2022, 2023, 2024, 2025, 2026];
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function pct(y: number) {
  return ((y - START_YEAR) / SPAN) * 100;
}

const ROLES: RoleItem[] = [
  {
    company: "webkeyz",
    summary:
      "Promoted twice in less than four years, from Junior Designer to Mid-Level Designer to Senior Visual Designer.",
    dates: "Jun 2022 – Oct 2026",
    startYear: 2022 + 5 / 12,
    endYear: 2026 + 10 / 12,
    tag: "Senior Visual Designer",
  },
  {
    company: "ALIA ICT",
    summary:
      "Product Designer for a few months, working on a Saudi hotel reservation system.",
    dates: "Mar 2022 – May 2022",
    startYear: 2022 + 2 / 12,
    endYear: 2022 + 5 / 12,
    tag: "Product Designer",
  },
  {
    company: "Curawella",
    summary:
      "UI/UX Designer on startup products and healthcare solutions for medical firms.",
    dates: "Jul 2021 – Feb 2022",
    startYear: 2021 + 6 / 12,
    endYear: 2022 + 2 / 12,
    tag: "UI/UX Designer",
  },
  {
    company: "Vlaby & Low Calories",
    summary:
      "Freelance UI and prototyping for a chemistry education platform and UI/UX for a UAE diet-based restaurant app.",
    dates: "Apr 2021 – Jun 2021",
    startYear: 2021 + 3 / 12,
    endYear: 2021 + 6 / 12,
    tag: "Freelance UI/UX",
  },
  {
    company: "uxarabia",
    summary:
      "Worked briefly with a Jordanian design agency before starting a UI/UX diploma.",
    dates: "Dec 2020 – Jan 2021",
    startYear: 2020 + 11 / 12,
    endYear: 2021 + 1 / 12,
    tag: "Agency stint",
  },
];

export default function PathTimeline() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [playYear, setPlayYear] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = wrapRef.current?.querySelector(".pt-axis");
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    if (ratio < 0 || ratio > 1) {
      setPlayYear(null);
      return;
    }
    setPlayYear(START_YEAR + ratio * SPAN);
  };

  const label =
    playYear === null
      ? ""
      : `${MONTHS[Math.floor((playYear % 1) * 12)]} ${Math.floor(playYear)}`;

  return (
    <div
      className="pt-rows"
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPlayYear(null)}
    >
      <div className="pt-axisrow" aria-hidden="true">
        <div className="pt-axis-spacer" />
        <div className="pt-axis-spacer-when" />
        <div className="pt-axis">
          {TICKS.map((y) => (
            <span key={y} style={{ left: `${pct(y)}%` }}>
              {y}
            </span>
          ))}
          {playYear !== null && (
            <span
              className="pt-playhead"
              style={{ left: `${pct(playYear)}%` }}
            >
              <em>{label}</em>
            </span>
          )}
        </div>
      </div>

      <ol className="pt-list">
        {ROLES.map((r, i) => {
          const isOpen = openIdx === i;
          const isLit =
            playYear !== null &&
            playYear >= r.startYear &&
            playYear <= r.endYear;
          const left = Math.max(0, pct(r.startYear));
          const width = Math.max(1.8, pct(r.endYear) - left);

          return (
            <li
              key={r.company}
              className={
                "pt-row" +
                (isOpen ? " is-open" : "") +
                (isLit ? " is-lit" : "")
              }
            >
              <button
                type="button"
                className="pt-who"
                aria-expanded={isOpen}
                aria-controls={"pt-det-" + i}
                onClick={() => setOpenIdx((cur) => (cur === i ? null : i))}
              >
                <span>
                  <strong>{r.company}</strong>
                  <small>{r.tag}</small>
                </span>
                <span className="pt-pm" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              <div className="pt-when">{r.dates}</div>
              <div className="pt-track" aria-hidden="true">
                <span
                  className={"pt-bar" + (i === 0 ? " is-main" : "")}
                  style={{ left: `${left}%`, width: `${width}%` }}
                />
                {playYear !== null && (
                  <span
                    className="pt-guide"
                    style={{ left: `${pct(playYear)}%` }}
                  />
                )}
              </div>
              {isOpen && (
                <div className="pt-det" id={"pt-det-" + i}>
                  <p>{r.summary}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

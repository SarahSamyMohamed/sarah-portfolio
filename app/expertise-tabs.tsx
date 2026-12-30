"use client";

import { useState } from "react";
import Link from "next/link";

type MatrixPattern = readonly (readonly number[])[];

const TRACKS: readonly {
  id: "systems" | "process" | "mentoring" | "workflow";
  num: string;
  title: string;
  lead: string;
  metric: string;
  points: readonly string[];
  href: string;
  cta: string;
  accent: string;
  matrix: MatrixPattern;
}[] = [
  {
    id: "systems",
    num: "01",
    title: "Design systems",
    lead: "Growth creates chaos and inefficiencies. I build scalable design systems that put all teams on the same page so you have one source of truth.",
    metric: "50%+ faster dev · ~80% less setup",
    points: [
      "RTL / LTR responsive layouts",
      "Breakpoint, language & theme tokens",
      "4 input types & 8 field states",
      "Component & interaction documentation",
    ],
    href: "/expertise#design-systems",
    cta: "Systems that scale",
    accent: "#d92f1e",
    matrix: [
      [0, 1, 1, 0, 1, 1, 0],
      [1, 2, 1, 1, 1, 2, 1],
      [1, 1, 2, 1, 2, 1, 1],
      [0, 1, 1, 2, 1, 1, 0],
      [1, 1, 2, 1, 2, 1, 1],
      [1, 2, 1, 1, 1, 2, 1],
      [0, 1, 1, 0, 1, 1, 0],
    ],
  },
  {
    id: "process",
    num: "02",
    title: "Design process",
    lead: "A flexible 19-step workflow covering audit, research, information architecture, visual direction, developer handoff, and launch QA.",
    metric: "4 structured phases · 19 steps",
    points: [
      "Audit, discovery & user research",
      "Flows, architecture & AI wireframing",
      "Visual direction & tokenized scaling",
      "Developer handoff & launch QA",
    ],
    href: "/expertise#process",
    cta: "See the 19-step process",
    accent: "#eab855",
    matrix: [
      [1, 1, 0, 0, 0, 1, 1],
      [2, 2, 1, 0, 0, 1, 1],
      [0, 1, 2, 1, 0, 0, 1],
      [0, 0, 1, 2, 1, 0, 0],
      [1, 0, 0, 1, 2, 1, 0],
      [1, 1, 0, 0, 1, 2, 2],
      [1, 1, 0, 0, 0, 1, 1],
    ],
  },
  {
    id: "mentoring",
    num: "03",
    title: "Teamwork & mentoring",
    lead: "Hands-on critique and visual direction that raise team polish, close brand gaps, and keep design aligned under real client feedback.",
    metric: "10+ designers mentored",
    points: [
      "Concept & layout critique",
      "Editorial visual direction",
      "Brand consistency coaching",
      "Feedback turned into clear patterns",
    ],
    href: "/expertise#mentoring",
    cta: "How I mentor teams",
    accent: "#d92f1e",
    matrix: [
      [0, 0, 1, 1, 1, 0, 0],
      [0, 1, 2, 1, 2, 1, 0],
      [1, 2, 1, 2, 1, 2, 1],
      [1, 1, 2, 2, 2, 1, 1],
      [1, 1, 1, 2, 1, 1, 1],
      [0, 1, 1, 1, 1, 1, 0],
      [0, 0, 1, 1, 1, 0, 0],
    ],
  },
  {
    id: "workflow",
    num: "04",
    title: "Workflow ownership",
    lead: "Operational structure for Figma libraries, seat optimization, tool migrations, and faster UI quality-control reporting across squads.",
    metric: "XD-to-Figma migration & QC",
    points: [
      "Figma workspace organization",
      "Seat & license cost optimization",
      "Smooth tool migrations",
      "Clear QC reporting across squads",
    ],
    href: "/expertise#workflow",
    cta: "Explore workflow ownership",
    accent: "#eab855",
    matrix: [
      [2, 2, 2, 1, 1, 1, 1],
      [1, 1, 1, 1, 0, 0, 1],
      [2, 2, 2, 2, 2, 1, 1],
      [1, 0, 0, 1, 1, 1, 1],
      [2, 2, 2, 1, 1, 0, 1],
      [1, 1, 1, 1, 1, 1, 1],
      [1, 1, 2, 2, 2, 2, 2],
    ],
  },
];

export default function ExpertiseTabs() {
  const [activeId, setActiveId] =
    useState<(typeof TRACKS)[number]["id"]>("systems");
  const active = TRACKS.find((t) => t.id === activeId) ?? TRACKS[0];

  return (
    <div className="kp-services">
      <div className="kp-services-head">
        <div>
          <p className="kp-kicker">Capabilities</p>
          <h2 id="how-h" className="kp-sec-h2">
            Services
          </h2>
        </div>

        <div
          className="kp-service-tabs"
          role="tablist"
          aria-label="Areas of expertise"
        >
          {TRACKS.map((t) => {
            const isActive = t.id === activeId;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={"xtab-" + t.id}
                aria-selected={isActive}
                aria-controls={"xpanel-" + t.id}
                className={"kp-service-tab" + (isActive ? " is-active" : "")}
                onClick={() => setActiveId(t.id)}
              >
                <span className="kp-tab-num">{t.num}</span>
                <span>{t.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <article
        id={"xpanel-" + active.id}
        role="tabpanel"
        aria-labelledby={"xtab-" + active.id}
        className="kp-service-card"
      >
        <div className="kp-service-top">
          <h3>{active.title}</h3>
          <Link href="/#contact" className="kp-pill-dark">
            Connect <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="kp-service-body">
          <div className="kp-service-copy">
            <p className="kp-service-metric">{active.metric}</p>
            <p className="kp-service-lead">{active.lead}</p>

            <ul className="kp-service-list">
              {active.points.map((pt) => (
                <li key={pt}>
                  <span aria-hidden="true">·</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <Link href={active.href} className="kp-pill-dark kp-service-cta">
              <span aria-hidden="true">↗</span> {active.cta}
            </Link>
          </div>

          <div
            className="kp-dot-art"
            aria-hidden="true"
            style={{ "--kp-dot-accent": active.accent } as React.CSSProperties}
          >
            {active.matrix.flatMap((row, rIdx) =>
              row.map((val, cIdx) => (
                <span
                  key={`${rIdx}-${cIdx}`}
                  className={
                    val === 2
                      ? "is-on"
                      : val === 1
                        ? "is-mid"
                        : "is-off"
                  }
                />
              )),
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

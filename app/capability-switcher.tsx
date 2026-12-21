"use client";

import { useState } from "react";
import Link from "next/link";
import Glyph, { type GlyphName } from "./glyphs";
import { systems, mentoring, workflow } from "@/data/content";

type CapItem = {
  id: string;
  title: string;
  glyph: GlyphName;
  summary: string;
  points: string[];
  metric?: string;
};

const capabilities: CapItem[] = [
  {
    id: "design-systems",
    title: "Design systems",
    glyph: "cross",
    summary:
      "Reusable, scalable design systems so teams stop rebuilding core styles, components, and structure on every project.",
    points: systems.slice(0, 4).map(([label]) => label),
    metric: "50%+ less dev time · ~80% less setup time",
  },
  {
    id: "process",
    title: "Design process",
    glyph: "tri",
    summary:
      "A flexible 19-step end-to-end UX and visual workflow adapted to each product—from audit and research through handoff and launch QA.",
    points: [
      "Audit & discovery",
      "Information architecture & AI wireframing",
      "Visual direction & tokenized systems",
      "Developer handoff & design QA",
    ],
  },
  {
    id: "mentoring",
    title: "Teamwork & mentoring",
    glyph: "orbit",
    summary:
      "Helping designers elevate visual strategy, close brand gaps, and stay aligned with product identity under real client feedback.",
    points: mentoring.map(([label]) => label),
    metric: "10+ designers mentored",
  },
  {
    id: "workflow",
    title: "Workflow ownership",
    glyph: "pinwheel",
    summary:
      "Structuring Figma libraries, optimizing seat usage, leading tool migrations, and establishing faster UI quality-control workflows.",
    points: workflow.map(([label]) => label),
    metric: "140+ UI issues reported in 3 days",
  },
];

export default function CapabilitySwitcher() {
  const [active, setActive] = useState(0);
  const current = capabilities[active];

  return (
    <div className="capx">
      <div className="cap-tiles" role="tablist" aria-label="Core capabilities">
        {capabilities.map((cap, i) => {
          const isActive = i === active;
          return (
            <button
              key={cap.id}
              type="button"
              role="tab"
              id={"cap-tab-" + cap.id}
              aria-selected={isActive}
              aria-controls={"cap-panel-" + cap.id}
              className={"cap-tile" + (isActive ? " is-active" : "")}
              onClick={() => setActive(i)}
            >
              <Glyph name={cap.glyph} spin={isActive} className="cap-tile-gl" />
              <span className="cap-tile-t">{cap.title}</span>
            </button>
          );
        })}
      </div>

      <div
        className="cap-card"
        role="tabpanel"
        id={"cap-panel-" + current.id}
        aria-labelledby={"cap-tab-" + current.id}
      >
        <div className="cap-card-top">
          <span className="cap-index">0{active + 1} / 04</span>
          <Glyph name={current.glyph} spin className="cap-card-gl" />
        </div>
        <h3>{current.title}</h3>
        <p className="cap-summary">{current.summary}</p>
        <ul className="cap-points">
          {current.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <div className="cap-card-foot">
          {current.metric ? (
            <span className="cap-metric">{current.metric}</span>
          ) : (
            <span />
          )}
          <Link className="pill pill-dark" href={"/expertise#" + current.id}>
            Explore details <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

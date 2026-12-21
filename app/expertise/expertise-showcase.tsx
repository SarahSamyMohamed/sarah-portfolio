"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { systems, steps, mentoring, workflow } from "@/data/content";
import { media } from "@/data/media";
import Glyph, { type GlyphName } from "../glyphs";

type FilterId = "all" | "design-systems" | "process" | "mentoring" | "workflow";

const processPhases = [
  { id: "audit", title: "Audit & discovery", start: 0, end: 4, glyph: "globe" as GlyphName },
  { id: "definition", title: "Definition", start: 4, end: 8, glyph: "tri" as GlyphName },
  { id: "visual", title: "Visual design", start: 8, end: 16, glyph: "burst" as GlyphName },
  { id: "delivery", title: "Delivery", start: 16, end: 19, glyph: "orbit" as GlyphName },
];

const tabs: { id: FilterId; label: string; count: number }[] = [
  { id: "all", label: "All", count: systems.length + steps.length + mentoring.length + workflow.length },
  { id: "design-systems", label: "Design systems", count: systems.length },
  { id: "process", label: "Design process", count: steps.length },
  { id: "mentoring", label: "Mentoring", count: mentoring.length },
  { id: "workflow", label: "Workflow", count: workflow.length },
];

const systemCards = [
  {
    asset: "expertise/system",
    kicker: "Foundations",
    title: "Reusable system architecture",
    desc: "Built to avoid rebuilding core styles, components, and structure for every project — delivering at least 50% less development time and ~80% less initial project setup time.",
    entries: [] as string[][],
  },
  {
    asset: "expertise/components",
    kicker: "Components",
    title: "Variants & layer structure",
    desc: "RTL/LTR layouts, 4 input types, 8 field states, and clean properly named layers across teams.",
    entries: systems.slice(0, 2),
  },
  {
    asset: "expertise/tokens",
    kicker: "Tokens",
    title: "Breakpoints, language & theme",
    desc: "One-click responsive breakpoints, font switching, and controlled sub-brand color theming.",
    entries: systems.slice(2, 5),
  },
  {
    asset: "expertise/documentation",
    kicker: "Specs",
    title: "Screen behavior documentation",
    desc: "Behavior, interactions, and edge cases documented before native Figma annotations.",
    entries: systems.slice(5, 6),
  },
];

const workflowGlyphs: GlyphName[] = ["sqcirc", "dots", "pinwheel", "cross"];

function MediaCard({
  assetId,
  kicker,
  title,
  desc,
  contain = false,
}: {
  assetId: string;
  kicker: string;
  title: string;
  desc: string;
  contain?: boolean;
}) {
  const img = media[assetId];
  return (
    <article className="pg-card">
      <div className={"pg-card-media" + (contain ? " is-contain" : "")}>
        {img && img.status === "available" ? (
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="(max-width:760px) 92vw, (max-width:1100px) 46vw, 44vw"
          />
        ) : (
          <div className="pg-card-empty">
            <Glyph name="spark" className="gl-mustard" />
          </div>
        )}
        <span className="pg-go" aria-hidden="true">
          <Glyph name="spark" className="pg-go-gl" />
        </span>
        <div className="pg-ov">
          <div className="pg-ov-h">
            <span className="pg-ov-t">{title}</span>
          </div>
          <p className="pg-ov-d">{desc}</p>
          <span className="pill pill-line pg-ov-c">{kicker}</span>
        </div>
      </div>
      <div className="pg-card-meta">
        <h3>{title}</h3>
        <span className="pg-card-tag">{kicker}</span>
      </div>
    </article>
  );
}

export default function ExpertiseShowcase() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [openPhase, setOpenPhase] = useState<string>("audit");

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.slice(1) as FilterId;
      if (
        hash === "design-systems" ||
        hash === "process" ||
        hash === "mentoring" ||
        hash === "workflow"
      ) {
        setFilter(hash);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const show = (id: FilterId) => filter === "all" || filter === id;
  const activeTab = tabs.find((t) => t.id === filter)!;

  return (
    <section className="wk-sec">
      <div className="wrap">
        <div className="wk-tabs" role="group" aria-label="Filter expertise areas">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="wk-tab"
              aria-pressed={filter === tab.id}
              onClick={() => {
                setFilter(tab.id);
                if (typeof window !== "undefined") {
                  window.history.replaceState(
                    null,
                    "",
                    tab.id === "all" ? "/expertise" : "/expertise#" + tab.id,
                  );
                }
              }}
            >
              <span>{tab.label}</span>
              <sup>{tab.count}</sup>
            </button>
          ))}
        </div>

        <span className="sr-only" aria-live="polite">
          Showing {activeTab.label}, {activeTab.count} items
        </span>

        {show("design-systems") && (
          <section className="xp-group" id="design-systems">
            <div className="xp-group-head">
              <div>
                <span className="sec-kicker">01 · Systems</span>
                <h2>Design systems</h2>
              </div>
              <p>
                Reusable, scalable design systems that avoid rebuilding core
                styles, components, and structure for every project — saving
                50%+ development time and ~80% initial project setup time.
              </p>
            </div>

            <div className="wk-grid">
              {systemCards.map((card) => (
                <div className="xp-card-block" key={card.asset}>
                  <MediaCard
                    assetId={card.asset}
                    kicker={card.kicker}
                    title={card.title}
                    desc={card.desc}
                  />
                  {card.entries.length > 0 && (
                    <dl className="xp-entries">
                      {card.entries.map(([term, def]) => (
                        <div key={term}>
                          <dt>{term}</dt>
                          <dd>{def}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {show("process") && (
          <section className="xp-group" id="process">
            <div className="xp-group-head">
              <div>
                <span className="sec-kicker">02 · Process</span>
                <h2>Design process</h2>
              </div>
              <p>
                A flexible 19-step workflow adapted to each project — from UX
                audit and discovery through tokenized scaling, handoff, and
                launch QA.
              </p>
            </div>

            <div className="xp-phase-grid">
              {processPhases.map((phase) => {
                const isOpen = openPhase === phase.id || filter === "process";
                const items = steps.slice(phase.start, phase.end);
                return (
                  <article
                    key={phase.id}
                    className={"xp-phase-card" + (isOpen ? " is-open" : "")}
                  >
                    <button
                      type="button"
                      className="xp-phase-trigger"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenPhase((cur) => (cur === phase.id ? "" : phase.id))
                      }
                    >
                      <span className="xp-phase-top">
                        <span className="xp-phase-num">
                          {String(phase.start + 1).padStart(2, "0")}–
                          {String(phase.end).padStart(2, "0")}
                        </span>
                        <Glyph
                          name={phase.glyph}
                          spin={isOpen}
                          className="xp-phase-gl"
                        />
                      </span>
                      <span className="xp-phase-title-row">
                        <span className="xp-phase-title">{phase.title}</span>
                        <span className="xp-phase-count">
                          {items.length} steps {isOpen ? "−" : "+"}
                        </span>
                      </span>
                    </button>

                    {isOpen && (
                      <ol className="xp-step-list" start={phase.start + 1}>
                        {items.map(([term, def]) => (
                          <li key={term}>
                            <strong>{term}</strong>
                            <span>{def}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {show("mentoring") && (
          <section className="xp-group" id="mentoring">
            <div className="xp-group-head">
              <div>
                <span className="sec-kicker">03 · Leadership</span>
                <h2>Teamwork &amp; mentoring</h2>
              </div>
              <p>
                Helping designers realign visual strategy, strengthen craft, and
                earn client sign-off — with 10+ designers mentored.
              </p>
            </div>

            <div className="xp-mentor-stories">
              {mentoring.map(([label, text], i) => (
                <article className="xp-story-card" key={label}>
                  <span className="xp-story-index">0{i + 1}</span>
                  <h3>{label}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>

            <div className="wk-grid">
              <MediaCard
                assetId="expertise/mentoring-before"
                kicker="Before"
                title="Initial visual concepts"
                desc="Early variations that drifted away from the client’s established identity."
              />
              <MediaCard
                assetId="expertise/mentoring-after"
                kicker="After"
                title="Revised editorial concept"
                desc="Asymmetrical typography and overlapping editorial layout aligned with the brand."
                contain
              />
            </div>
          </section>
        )}

        {show("workflow") && (
          <section className="xp-group" id="workflow">
            <div className="xp-group-head">
              <div>
                <span className="sec-kicker">04 · Operations</span>
                <h2>Workflow ownership</h2>
              </div>
              <p>
                Structuring tools, teams, and quality control so design,
                development, and testing stay aligned at scale.
              </p>
            </div>

            <div className="wk-grid">
              {workflow.map(([title, desc], i) => (
                <article className="xp-workflow-card" key={title}>
                  <div className="xp-wf-top">
                    <span className="xp-story-index">0{i + 1}</span>
                    <Glyph
                      name={workflowGlyphs[i]}
                      spin={i % 2 === 0}
                      className="xp-wf-gl"
                    />
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}

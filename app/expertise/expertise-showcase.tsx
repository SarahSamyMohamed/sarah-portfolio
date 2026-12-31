"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { systems, steps, mentoring, workflow } from "@/data/content";
import { media } from "@/data/media";
import { CutEdge } from "../proof-marks";
import FooterDotCanvas from "../footer-dot-canvas";

type FilterId = "all" | "design-systems" | "process" | "mentoring" | "workflow";

const processPhases = [
  { id: "audit", title: "Audit & discovery", start: 0, end: 4, tone: "c-panel" },
  { id: "definition", title: "Definition", start: 4, end: 8, tone: "c-ink" },
  { id: "visual", title: "Visual design", start: 8, end: 16, tone: "c-red" },
  { id: "delivery", title: "Delivery", start: 16, end: 19, tone: "c-paper" },
];

const tabs: { id: FilterId; label: string; count: number }[] = [
  {
    id: "all",
    label: "All",
    count: systems.length + steps.length + mentoring.length + workflow.length,
  },
  { id: "design-systems", label: "Design systems", count: systems.length },
  { id: "process", label: "Design process", count: steps.length },
  { id: "mentoring", label: "Mentoring", count: mentoring.length },
  { id: "workflow", label: "Workflow", count: workflow.length },
];

const systemCards = [
  {
    asset: "expertise/system",
    videoSrc: "/assets/aistudio/Design_System_d95e27e4.mp4",
    kicker: "Foundations",
    title: "Reusable system architecture",
    desc: "Built to avoid rebuilding core styles, components, and structure for every project — delivering at least 50% less development time and ~80% less initial project setup time.",
    entries: [] as string[][],
  },
  {
    asset: "expertise/components",
    videoSrc: "/assets/aistudio/Component_Complexity_e1ae1a8b.mp4",
    kicker: "Components",
    title: "Variants & layer structure",
    desc: "RTL/LTR layouts, 4 input types, 8 field states, and clean properly named layers across teams.",
    entries: systems.slice(0, 2),
  },
  {
    asset: "expertise/tokens",
    videoSrc:
      "/assets/aistudio/Layer_Structure__Design_Tokens___Hand-Off_7eb0c8a8.mp4",
    kicker: "Tokens",
    title: "Breakpoints, language & theme",
    desc: "One-click responsive breakpoints, font switching, and controlled sub-brand color theming.",
    entries: systems.slice(2, 5),
  },
  {
    asset: "expertise/documentation",
    videoSrc:
      "/assets/aistudio/Screen_Behavior___interactions_Documentation_919dbfde.mp4",
    kicker: "Specs",
    title: "Screen behavior documentation",
    desc: "Behavior, interactions, and edge cases documented before native Figma annotations.",
    entries: systems.slice(5, 6),
  },
];

const mentorTones = ["c-panel", "c-mustard", "c-paper"];

function ProofMedia({
  assetId,
  videoSrc,
  kicker,
  title,
  desc,
  contain = false,
  note,
}: {
  assetId: string;
  videoSrc?: string;
  kicker: string;
  title: string;
  desc: string;
  contain?: boolean;
  note?: string;
}) {
  const img = media[assetId];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const playVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
  };

  const pauseVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
  };

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  return (
    <article
      className={"xp-media-card" + (videoSrc ? " is-video" : "")}
      onMouseEnter={videoSrc ? playVideo : undefined}
      onMouseLeave={videoSrc ? pauseVideo : undefined}
    >
      <div className={"wk-card-media" + (contain ? " is-contain" : "")}>
        {videoSrc ? (
          <>
            <video
              ref={videoRef}
              src={videoSrc + "#t=0.001"}
              poster={img && img.status === "available" ? img.src : undefined}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={title}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            />
            <button
              type="button"
              className={"xp-video-toggle" + (playing ? " is-playing" : "")}
              aria-label={
                playing ? `Pause ${title} preview` : `Play ${title} preview`
              }
              aria-pressed={playing}
              onClick={toggleVideo}
              onFocus={playVideo}
              onBlur={pauseVideo}
            >
              <span className="xp-video-badge" aria-hidden="true">
                <svg
                  viewBox="0 0 16 16"
                  width="10"
                  height="10"
                  fill="currentColor"
                >
                  <path d="M4 2.5v11l9-5.5L4 2.5Z" />
                </svg>
                Hover to play
              </span>
            </button>
          </>
        ) : img && img.status === "available" ? (
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="(max-width:760px) 92vw, (max-width:1100px) 46vw, 44vw"
          />
        ) : (
          <div className="pg-card-empty">{title}</div>
        )}
      </div>
      <div className="xp-media-meta">
        <div className="wk-card-top">
          <span className="wk-card-kind">{kicker}</span>
          {note && <span className="hand xp-media-note">{note}</span>}
        </div>
        <h3>{title}</h3>
        <p>{desc}</p>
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
    <div className="xp2-root">
      <div className="wrap xp2-filter-wrap">
        <div className="wk-filter-row">
          <div
            className="proof-switch"
            role="group"
            aria-label="Filter expertise areas"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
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
                {tab.label} <sup>{tab.count}</sup>
              </button>
            ))}
          </div>
          <p className="ds-count" aria-live="polite">
            Showing {activeTab.label} ({activeTab.count} items)
          </p>
        </div>
      </div>

      {/* ---------- Chapter 01 (Black Canvas): Design Systems ---------- */}
      {show("design-systems") && (
        <section
          className="wl-ch-wrap xp2-sec-first"
          id="design-systems"
          aria-labelledby="xp-ds-h"
        >
          <div className="wrap wl-ch">
            <div className="wl-chl">
              <span className="wl-no">01</span>
              <span className="wl-nm">Design systems</span>
            </div>
            <div className="wl-body">
              <h2 id="xp-ds-h">Foundations teams can build on</h2>
              <p className="wl-lead">
                Reusable, scalable design systems that avoid rebuilding core
                styles, components, and structure for every project — saving
                50%+ development time and ~80% initial project setup time.
              </p>
            </div>
            <div className="wl-media-full">
              <div className="wk-grid">
                {systemCards.map((card) => (
                  <div className="xp-card-block" key={card.asset}>
                    <ProofMedia
                      assetId={card.asset}
                      videoSrc={card.videoSrc}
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
            </div>
          </div>
        </section>
      )}

      {/* ---------- Chapter 02 (Mustard Cut-Paper Band): Design Process ---------- */}
      {show("process") && (
        <section
          className="band wl-dec-band wl-tone-mustard xp2-band"
          id="process"
          aria-labelledby="xp-proc-h"
        >
          <CutEdge fill="#eab855" />
          <div className="band-fill band-mustard kp-dot-host">
            <FooterDotCanvas
              spacing={22}
              baseAlpha={0.12}
              maxExtraAlpha={0.44}
              maxExtraRadius={4.0}
            />
            <div className="wrap wl-ch is-band-ch">
              <div className="wl-chl">
                <span className="wl-no">02</span>
                <span className="wl-nm">Design process</span>
              </div>
              <div className="wl-body">
                <h2 id="xp-proc-h">A flexible 19-step workflow</h2>
                <p className="wl-lead">
                  Adapted to each project — from UX audit and discovery through
                  tokenized scaling, developer handoff, and launch QA.
                </p>
              </div>
              <div className="wl-media-full">
                <div className="xp-phase-grid">
                  {processPhases.map((phase) => {
                    const isOpen =
                      openPhase === phase.id || filter === "process";
                    const items = steps.slice(phase.start, phase.end);
                    return (
                      <article
                        key={phase.id}
                        className={
                          "xp-phase-card " +
                          phase.tone +
                          (isOpen ? " is-open" : "")
                        }
                      >
                        <button
                          type="button"
                          className="xp-phase-trigger"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setOpenPhase((cur) =>
                              cur === phase.id ? "" : phase.id,
                            )
                          }
                        >
                          <span className="xp-phase-top">
                            <span className="xp-phase-num">
                              {String(phase.start + 1).padStart(2, "0")}–
                              {String(phase.end).padStart(2, "0")}
                            </span>
                            <span className="xp-phase-count">
                              {items.length} steps {isOpen ? "−" : "+"}
                            </span>
                          </span>
                          <span className="xp-phase-title">{phase.title}</span>
                        </button>

                        {isOpen && (
                          <ol
                            className="xp-step-list"
                            start={phase.start + 1}
                          >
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
              </div>
            </div>
          </div>
          <CutEdge fill="#eab855" flip />
        </section>
      )}

      {/* ---------- Chapter 03 (Black Canvas): Teamwork & Mentoring ---------- */}
      {show("mentoring") && (
        <section
          className="wl-ch-wrap"
          id="mentoring"
          aria-labelledby="xp-ment-h"
        >
          <div className="wrap wl-ch">
            <div className="wl-chl">
              <span className="wl-no">03</span>
              <span className="wl-nm">Teamwork &amp; mentoring</span>
            </div>
            <div className="wl-body">
              <h2 id="xp-ment-h">Raising the craft of the team</h2>
              <p className="wl-lead">
                Helping designers realign visual strategy, strengthen craft, and
                earn client sign-off — with 10+ designers mentored.
              </p>
            </div>
            <div className="wl-media-full xp2-mentor-wrap">
              <div className="xp-mentor-stories">
                {mentoring.map(([label, text], i) => (
                  <article
                    className={"xp-story-card " + mentorTones[i]}
                    key={label}
                  >
                    <span className="xp-story-index">0{i + 1}</span>
                    <h3>{label}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>

              <div className="wk-grid">
                <ProofMedia
                  assetId="expertise/mentoring-before"
                  kicker="Before"
                  title="Initial visual concepts"
                  desc="Early variations that drifted away from the client’s established identity."
                  note="off-brand drift"
                />
                <ProofMedia
                  assetId="expertise/mentoring-after"
                  kicker="After"
                  title="Revised editorial concept"
                  desc="Asymmetrical typography and overlapping editorial layout aligned with the brand."
                  contain
                  note="client selected"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Chapter 04 (Dark Gray Cut-Paper Band): Workflow Ownership ---------- */}
      {show("workflow") && (
        <section
          className="band wl-dec-band wl-tone-panel xp2-band"
          id="workflow"
          aria-labelledby="xp-wf-h"
        >
          <CutEdge fill="#161616" />
          <div className="band-fill band-paper kp-dot-host">
            <FooterDotCanvas
              spacing={22}
              baseAlpha={0.12}
              maxExtraAlpha={0.44}
              maxExtraRadius={4.0}
            />
            <div className="wrap wl-ch is-band-ch">
              <div className="wl-chl">
                <span className="wl-no">04</span>
                <span className="wl-nm">Workflow ownership</span>
              </div>
              <div className="wl-body">
                <h2 id="xp-wf-h">Keeping design and delivery aligned</h2>
                <p className="wl-lead">
                  Structuring tools, teams, and quality control so design,
                  development, and testing stay aligned at scale.
                </p>
              </div>
              <div className="wl-media-full">
                <ol className="xp-wf-list xp2-wf-list">
                  {workflow.map(([title, desc], i) => (
                    <li key={title} className="xp-wf-row">
                      <span className="hand xp-wf-num">0{i + 1}</span>
                      <h3>{title}</h3>
                      <p>{desc}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
          <CutEdge fill="#161616" flip />
        </section>
      )}
    </div>
  );
}

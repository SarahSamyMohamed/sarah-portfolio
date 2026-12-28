"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/data/projects";
import { art, media } from "@/data/media";

type FilterId = "all" | "case-studies" | "design" | "mobile" | "websites";

const tabs: { id: FilterId; label: string; count: number }[] = [
  { id: "all", label: "All", count: projects.length },
  {
    id: "case-studies",
    label: "Case studies",
    count: projects.filter((p) => Boolean(p.premise)).length,
  },
  {
    id: "design",
    label: "Design projects",
    count: projects.filter((p) => !p.premise).length,
  },
  {
    id: "mobile",
    label: "Mobile",
    count: projects.filter((p) => p.mobile).length,
  },
  {
    id: "websites",
    label: "Websites",
    count: projects.filter((p) => !p.mobile).length,
  },
];

function getCardImage(p: Project) {
  const cover = media[p.slug + "/cover"];
  if (cover && cover.status === "available") return cover;
  const file = p.premise
    ? "cover"
    : p.slug === "orbion-ai"
      ? "dark-01"
      : art[p.slug][0];
  return media[p.slug + "/" + file];
}

function WorkCard({ p, index }: { p: Project; index: number }) {
  const img = getCardImage(p);
  const hasFullCover = Boolean(
    media[p.slug + "/cover"] && media[p.slug + "/cover"].status === "available",
  );
  const isPhone = !hasFullCover && !p.premise && p.mobile;
  const kind = p.premise
    ? p.mobile
      ? "Case study · Mobile"
      : "Case study · Web"
    : p.mobile
      ? "Mobile app"
      : "Website";
  const desc = p.premise || p.description.split(". ")[0] + ".";

  return (
    <Link href={"/work/" + p.slug} className="wk-card">
      <div className={"wk-card-media" + (isPhone ? " is-contain" : "")}>
        {img && img.status === "available" ? (
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="(max-width:760px) 92vw, (max-width:1100px) 46vw, 44vw"
          />
        ) : (
          <div className="pg-card-empty">{p.name}</div>
        )}
      </div>

      <div className="wk-card-meta">
        <div className="wk-card-top">
          <span className="wk-card-num">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="wk-card-kind">{kind}</span>
        </div>
        <h3>{p.name}</h3>
        <p className="wk-card-desc">{desc}</p>
        <span className="wk-card-go">
          {p.premise ? "Read case study" : "View showcase"}{" "}
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

export default function Collection() {
  const [filter, setFilter] = useState<FilterId>("all");

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash === "design") setFilter("design");
      else if (hash === "case-studies") setFilter("case-studies");
      else if (hash === "mobile") setFilter("mobile");
      else if (hash === "websites") setFilter("websites");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const list = projects.filter((p) => {
    if (filter === "case-studies") return Boolean(p.premise);
    if (filter === "design") return !p.premise;
    if (filter === "mobile") return p.mobile;
    if (filter === "websites") return !p.mobile;
    return true;
  });

  const activeTab = tabs.find((t) => t.id === filter)!;

  return (
    <section className="wk-sec">
      <div className="wrap">
        <div className="wk-filter-row">
          <div
            className="proof-switch"
            role="group"
            aria-label="Filter projects"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={filter === tab.id}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label} <sup>{tab.count}</sup>
              </button>
            ))}
          </div>
          <p className="ds-count" aria-live="polite">
            Showing {list.length} of {projects.length} projects ({activeTab.label})
          </p>
        </div>

        <div className="wk-grid">
          {list.map((p) => (
            <WorkCard
              key={p.slug}
              p={p}
              index={projects.findIndex((item) => item.slug === p.slug)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

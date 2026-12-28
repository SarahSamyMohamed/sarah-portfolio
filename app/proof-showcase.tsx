"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { art, media } from "@/data/media";

type FilterId = "all" | "mobile" | "web";

export default function DesignShowcaseGrid({ items }: { items: Project[] }) {
  const [filter, setFilter] = useState<FilterId>("all");

  const filtered = items.filter((p) => {
    if (filter === "mobile") return p.mobile;
    if (filter === "web") return !p.mobile;
    return true;
  });

  return (
    <div className="ds-wrap">
      <div className="ds-head">
        <div>
          <p className="ds-kicker">Visual design archive</p>
          <h2 className="lead" id="archive-h">
            Nine more products, shaped for clarity
          </h2>
        </div>

        <div className="filters">
          <div className="proof-switch" role="group" aria-label="Filter visual design projects">
            {(
              [
                ["all", "All"],
                ["mobile", "Mobile"],
                ["web", "Websites"],
              ] as [FilterId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="ds-count" aria-live="polite">
            Showing {filtered.length} of {items.length} projects
          </p>
        </div>
      </div>

      <div className="ds-grid">
        {filtered.map((p) => {
          const cover = media[p.slug + "/cover"];
          const fallback =
            p.slug === "orbion-ai"
              ? media[p.slug + "/dark-01"]
              : media[p.slug + "/" + art[p.slug][0]];
          const img = cover?.status === "available" ? cover : fallback;
          const kind = p.mobile ? "Mobile app" : "Website";
          const excerpt = p.description.split(". ")[0] + ".";

          return (
            <Link key={p.slug} href={"/work/" + p.slug} className="ds-card">
              <div className="ds-media">
                {img?.status === "available" && (
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(max-width:760px) 92vw, (max-width:1100px) 46vw, 32vw"
                  />
                )}
              </div>
              <div className="ds-meta">
                <span className="ds-kind">{kind}</span>
                <h3>{p.name}</h3>
                <p>{excerpt}</p>
                <span className="ds-go">
                  View project <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

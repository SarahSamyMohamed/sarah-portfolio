"use client";
import { useState } from "react";
import { projects } from "@/data/projects";
import { ProjectGallery, ProjectFeature } from "../ui";
export default function Collection() {
  const [filter, set] = useState("All");
  const list = projects.filter(
    (p) => filter === "All" || p.mobile === (filter === "Mobile"),
  );
  return (
    <>
      <div className="filters flex gap-6 my-10">
        {["All", "Mobile", "Websites"].map((f) => (
          <button key={f} onClick={() => set(f)} aria-pressed={filter === f}>
            {f}
          </button>
        ))}
      </div>
      <span aria-live="polite" className="sr-only">
        {list.length} projects
      </span>
      <h2>Case studies</h2>
      {list
        .filter((p) => p.premise)
        .map((p, i) => (
          <ProjectFeature key={p.slug} p={p} index={i} />
        ))}
      <h2 id="design">Design projects</h2>
      <ProjectGallery list={list.filter((p) => !p.premise)} />
    </>
  );
}

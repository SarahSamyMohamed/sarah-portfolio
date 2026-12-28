"use client";

import { useState, type CSSProperties } from "react";

// Deterministic micro-jitter so SSR and client match with zero hydration warnings
function hash(n: number) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

type Stick = {
  i: number;
  x: number;
  y: number;
  r: number;
  fx: number;
  fy: number;
  fr: number;
  saved: boolean;
  h: number;
};

const STICKS: Stick[] = Array.from({ length: 100 }, (_, i) => {
  const group = Math.floor(i / 5);
  const pos = i % 5;
  const x = 18 + group * 58 + pos * 9.5;
  const h = 44 + (hash(i) - 0.5) * 9;
  const r = (hash(i + 40) - 0.5) * 6;
  const saved = i < 80;
  // Tilted, lowered "crossed-out / saved" resting position
  const fx = x + (saved ? 2 + (hash(i + 90) - 0.5) * 6 : 0);
  const fy = saved ? 30 + (hash(i + 150) - 0.5) * 5 : 0;
  const fr = saved ? 72 + (hash(i + 200) - 0.5) * 28 : r;
  return { i, x, y: 14, r, fx, fy, fr, saved, h };
});

export default function TallyProof() {
  const [state, setState] = useState<"before" | "after">("after");

  return (
    <figure className="figure" id="fig" data-state={state}>
      <svg
        className="tally"
        viewBox="0 0 1196 118"
        role="img"
        aria-label={
          state === "after"
            ? "100 marks representing initial project setup effort. 80 marks are crossed down in mustard and red to show ~80% less initial project setup time with reusable design systems and tokens."
            : "100 standing marks representing manual project setup effort before reusable design systems and tokens."
        }
      >
        <line className="ground" x1="8" y1="90" x2="1188" y2="90" />
        {STICKS.map((s) => (
          <line
            key={s.i}
            className={"s" + (s.saved ? " a" : " b")}
            x1={0}
            y1={0}
            x2={0}
            y2={s.h}
            strokeWidth={3.2}
            style={
              {
                "--i": s.i,
                "--x": `${s.x}px`,
                "--y": `${s.y}px`,
                "--r": `${s.r}deg`,
                "--fx": `${s.fx}px`,
                "--fy": `${s.y + s.fy}px`,
                "--fr": `${s.fr}deg`,
              } as CSSProperties
            }
          />
        ))}
        <g className="note" aria-hidden="true">
          <path
            pathLength={1}
            d="M462,102 C560,116 740,114 875,92"
          />
          <path
            pathLength={1}
            d="M862,88 L878,92 L866,101"
          />
          <text x="12" y="114">
            ~80% less initial setup time
          </text>
          <text x="955" y="114" className="note-end">
            20% left to tailor
          </text>
        </g>
      </svg>

      <figcaption className="readout">
        <span
          className="proof-switch"
          role="group"
          aria-label="Compare project setup effort before and after reusable design systems"
        >
          <button
            type="button"
            aria-pressed={state === "before"}
            onClick={() => setState("before")}
          >
            Without system
          </button>
          <button
            type="button"
            aria-pressed={state === "after"}
            onClick={() => setState("after")}
          >
            With tokens
          </button>
        </span>
        <p aria-live="polite">
          {state === "after"
            ? "With reusable design systems and tokens, initial project setup drops by ~80% — and development time drops by 50%+."
            : "Building styles, components, and structure from scratch means repeating 100% of the setup on every new project."}
        </p>
      </figcaption>
    </figure>
  );
}

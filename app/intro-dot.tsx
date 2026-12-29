"use client";

import { useEffect, useState } from "react";

const LETTERS = ["S", "A", "R", "A", "H"];
const INTRO_DURATION_MS = 2900;

export default function IntroDot() {
  const [phase, setPhase] = useState<"playing" | "done">("playing");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const skipImmediately = reduced || params.get("autostart") === "1";

    const timer = window.setTimeout(
      () => {
        setPhase("done");
      },
      skipImmediately ? 0 : INTRO_DURATION_MS
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        setPhase("done");
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className="intro-curtain"
      aria-hidden="true"
      data-testid="intro-curtain"
      onClick={() => setPhase("done")}
    >
      <div className="intro-stage">
        <div className="intro-mark">
          {LETTERS.map((char, index) => (
            <span
              key={char + "-" + index}
              className={"intro-letter intro-l-" + index}
            >
              {char}
            </span>
          ))}
          <span className="intro-dot-slot">
            <span className="intro-halo" />
            <span className="intro-ball-x">
              <span className="intro-ball-y">
                <span className="intro-ball-shape" />
              </span>
            </span>
          </span>
        </div>
        <span className="intro-baseline" />
      </div>
    </div>
  );
}

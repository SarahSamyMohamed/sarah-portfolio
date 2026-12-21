"use client";

import { useEffect, useState } from "react";

const words = ["designer", "builder", "mentor", "partner"];

export default function RoleRotator() {
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let timer = 0;
    let swap = 0;

    const cycle = () => {
      timer = window.setTimeout(() => {
        if (reduced.matches) return;
        setExiting(true);
        swap = window.setTimeout(() => {
          setIndex((i) => (i + 1) % words.length);
          setExiting(false);
          cycle();
        }, 280);
      }, 2400);
    };

    cycle();
    const onChange = () => {
      window.clearTimeout(timer);
      window.clearTimeout(swap);
      if (reduced.matches) {
        setIndex(0);
        setExiting(false);
      } else {
        cycle();
      }
    };
    reduced.addEventListener("change", onChange);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(swap);
      reduced.removeEventListener("change", onChange);
    };
  }, []);

  return (
    <span className="rot" aria-hidden="true">
      <span className={"rot-w" + (exiting ? " is-out" : "")}>
        {words[index]}
      </span>
    </span>
  );
}

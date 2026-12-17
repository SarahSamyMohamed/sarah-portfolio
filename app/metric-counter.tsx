"use client";

import { useEffect, useState } from "react";

export default function MetricCounter({
  value,
  delay = 0,
}: {
  value: string;
  delay?: number;
}) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = value.match(/^([^0-9]*)(\d+)(.*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduced.matches) return;

    let raf = 0;
    let initRaf = 0;
    let timer = 0;
    let finished = false;

    const finishNow = () => {
      cancelAnimationFrame(initRaf);
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      finished = true;
      setDisplay(value);
    };

    initRaf = requestAnimationFrame(() => {
      if (!finished) {
        setDisplay(`${prefix}0${suffix}`);
      }
    });

    const duration = 1400;
    const startDelay = 850 + delay;
    timer = window.setTimeout(() => {
      const start = performance.now();
      const step = (now: number) => {
        if (reduced.matches) {
          finishNow();
          return;
        }
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - t) * (1 - t);
        const current = Math.round(eased * target);
        setDisplay(`${prefix}${current}${suffix}`);
        if (t < 1) {
          raf = requestAnimationFrame(step);
        } else {
          finished = true;
          setDisplay(value);
        }
      };
      raf = requestAnimationFrame(step);
    }, startDelay);

    const onReducedChange = () => {
      if (reduced.matches) {
        finishNow();
      }
    };
    reduced.addEventListener("change", onReducedChange);

    return () => {
      reduced.removeEventListener("change", onReducedChange);
      cancelAnimationFrame(initRaf);
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [value, delay]);

  return (
    <strong aria-label={value} className="tabular-nums">
      {display}
    </strong>
  );
}

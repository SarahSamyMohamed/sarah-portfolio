"use client";

import { useEffect, useState } from "react";

const greetings: { text: string; lang: string; dir?: "rtl" | "ltr" }[] = [
  { text: "Hi", lang: "en" },
  { text: "أهلاً", lang: "ar", dir: "rtl" },
  { text: "안녕", lang: "ko" },
  { text: "Hola", lang: "es" },
  { text: "Salut", lang: "fr" },
  { text: "Ciao", lang: "it" },
];

type Phase = "idle" | "out" | "prep" | "in";

export default function HeroGreeting() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let cycleTimer = 0;
    let swapTimer = 0;
    let raf = 0;

    const clearAll = () => {
      window.clearTimeout(cycleTimer);
      window.clearTimeout(swapTimer);
      cancelAnimationFrame(raf);
    };

    const scheduleNext = () => {
      cycleTimer = window.setTimeout(() => {
        if (reduced.matches) return;
        setPhase("out");
        swapTimer = window.setTimeout(() => {
          if (reduced.matches) return;
          setIndex((current) => (current + 1) % greetings.length);
          setPhase("prep");
          raf = requestAnimationFrame(() => {
            raf = requestAnimationFrame(() => {
              setPhase("in");
              scheduleNext();
            });
          });
        }, 320);
      }, 2400);
    };

    scheduleNext();

    const onReducedChange = () => {
      clearAll();
      if (reduced.matches) {
        setIndex(0);
        setPhase("idle");
      } else {
        scheduleNext();
      }
    };
    reduced.addEventListener("change", onReducedChange);

    return () => {
      clearAll();
      reduced.removeEventListener("change", onReducedChange);
    };
  }, []);

  const current = greetings[index];

  return (
    <span
      className={"greeting greeting-" + phase}
      lang={current.lang}
      dir={current.dir}
    >
      {current.text}
    </span>
  );
}

"use client";

import { useEffect, useState } from "react";

// Shown in this order. With reduced motion, only the English word appears.
const greetings = [
  { text: "أهلاً", lang: "ar", dir: "rtl" },
  { text: "Hi", lang: "en", dir: "ltr" },
  { text: "안녕", lang: "ko", dir: "ltr" },
] as const;

const HOLD_MS = 2600;

export default function HeroGreeting() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;

    const sync = () => {
      window.clearInterval(timer);
      if (reduced.matches) return;
      timer = window.setInterval(
        () => setIndex((i) => (i + 1) % greetings.length),
        HOLD_MS,
      );
    };

    sync();
    reduced.addEventListener("change", sync);
    return () => {
      window.clearInterval(timer);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return (
    <>
      <span className="sr-only">Hi</span>
      <span
        className="greeting"
        data-lang={greetings[index].lang}
        aria-hidden="true"
      >
        {greetings.map((g, i) => (
          <span
            key={g.lang}
            lang={g.lang}
            dir={g.dir}
            className={"greeting-word" + (i === index ? " is-on" : "")}
          >
            {g.text}
          </span>
        ))}
      </span>
    </>
  );
}

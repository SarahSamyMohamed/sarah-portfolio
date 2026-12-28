"use client";

import { useEffect } from "react";

export default function HomeMotion() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll<HTMLElement>(
      ".proof-hero .vd, .workhead, .p-mm, .p-tkh, .p-safe, .p-bah, .archive-sec, .how, .path, .foot-band .contact, .hand-ring",
    );

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.remove("will-reveal", "ring-draw");
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.96) {
        if (el.classList.contains("hand-ring")) {
          el.classList.add("ring-draw");
        } else {
          el.classList.add("will-reveal");
        }
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, []);

  return null;
}

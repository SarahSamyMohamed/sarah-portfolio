"use client";

import { useEffect } from "react";

const targets = [
  "main .metrics > *",
  "main h2",
  ".chapter strong",
  ".chapter .wrap > div",
  ".feature > div",
  ".gallery > a",
  "#gallery > .cta",
  "main .row",
  "main .split > div",
  "#contact > *",
].join(",");

export default function HomeMotion() {
  useEffect(() => {
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Map<Animation, Element>();
    const observer = new IntersectionObserver((entries) => {
      let previous: Element | null = null;
      let stagger = 0;
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.1) continue;
        const el = entry.target;
        observer.unobserve(el);
        if (reduced.matches || el.matches(":focus-within")) continue;
        stagger =
          previous === el.parentElement ? Math.min(stagger + 125, 375) : 0;
        previous = el.parentElement;
        const words = el.querySelectorAll("[data-word]");
        const artwork = el.matches(".preview, .gallery > a");
        const items = words.length ? Array.from(words) : [el];
        items.forEach((item, index) => {
          const animation = item.animate(
            [
              {
                opacity: 0,
                transform: words.length
                  ? "translateY(40%) rotate(2deg)"
                  : artwork
                    ? "translateY(38px) scale(.95)"
                    : "translateY(24px)",
              },
              ...(artwork ? [{
                offset: 0.82,
                opacity: 1,
                transform: "translateY(-3px) scale(.996)",
              }] : []),
              { opacity: 1, transform: "none" },
            ],
            {
              duration: artwork ? 1350 : words.length ? 1150 : 1000,
              easing: "cubic-bezier(.25,.55,.25,1)",
              delay: stagger + index * (words.length > 4 ? 65 : 135),
              fill: "backwards",
            },
          );
          running.set(animation, el);
          animation.onfinish = () => running.delete(animation);
        });
      }
    }, {threshold: 0.1});
    function finish(event?: Event) {
      for (const [animation, el] of running) {
        if (event?.type === "focusin" && !el.matches(":focus-within")) continue;
        animation.cancel();
        running.delete(animation);
      }
    }
    document.querySelectorAll(targets).forEach((el) => observer.observe(el));
    document.addEventListener("focusin", finish);
    reduced.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", finish);
      reduced.removeEventListener("change", finish);
      finish();
    };
  }, []);
  return null;
}

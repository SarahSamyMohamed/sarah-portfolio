"use client";

import { useEffect } from "react";

const targets = [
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
                filter: "blur(5px)",
                transform: words.length
                  ? "translateY(28%)"
                  : artwork
                    ? "translateY(28px) scale(.975)"
                    : "translateY(18px)",
              },
              {
                opacity: 1,
                filter: "blur(0px)",
                transform: "none",
              },
            ],
            {
              duration: artwork ? 950 : words.length ? 800 : 750,
              easing: "cubic-bezier(0.23, 1, 0.32, 1)",
              delay: stagger + index * (words.length > 4 ? 45 : 90),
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

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const SECTIONS = [
  { id: "hero-h", label: "Intro", href: "#top" },
  { id: "how", label: "Capabilities", href: "#how" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function KonpoRail({
  onMenuToggle,
  menuOpen,
}: {
  onMenuToggle: () => void;
  menuOpen: boolean;
}) {
  const path = usePathname();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (path !== "/") return;

    const update = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let found = 0;
      for (let i = 0; i < SECTIONS.length; i++) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= y) {
          found = i;
        }
      }
      setActiveIndex(found);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  const currentIndex = path === "/" ? activeIndex : 1;

  return (
    <aside className="kp-rail" aria-label="Section progress and menu">
      <button
        type="button"
        className="kp-rail-menu"
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        onClick={onMenuToggle}
      >
        <span aria-hidden="true">·</span>
        <span>{menuOpen ? "close" : "menu"}</span>
        <span aria-hidden="true">·</span>
      </button>

      <div className="kp-rail-track">
        <span className="kp-rail-line" aria-hidden="true" />
        <nav aria-label="Page sections" className="kp-rail-dots">
          {SECTIONS.map((s, i) => {
            const active = i === currentIndex;
            const href = path === "/" ? s.href : "/" + s.href;
            return (
              <a
                key={s.id}
                href={href}
                title={s.label}
                aria-label={s.label}
                aria-current={active ? "location" : undefined}
                className={"kp-rail-dot" + (active ? " is-active" : "")}
              >
                <i aria-hidden="true" />
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact, links } from "@/data/content";
import { media } from "@/data/media";
import Glyph, { type GlyphName } from "./glyphs";

const navMeta: Record<string, { glyph: GlyphName; spin?: boolean; note: string }> =
  {
    "/work": { glyph: "burst", spin: true, note: "13 projects shipped" },
    "/expertise": {
      glyph: "pinwheel",
      spin: true,
      note: "Four core disciplines",
    },
    "/about": { glyph: "clover", note: "Design systems, then polish" },
    "/#contact": { glyph: "spark", spin: true, note: "Let’s build together" },
  };

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const portrait = media["sarah/portrait"];

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="top">
        <div className="wrap top-inner">
          <Link className="mark" href="/" onClick={() => setOpen(false)}>
            {portrait?.status === "available" && (
              <span className="mark-av-wrap">
                <Image
                  className="mark-av"
                  src={portrait.src}
                  alt=""
                  width={40}
                  height={40}
                  sizes="40px"
                />
              </span>
            )}
            <span className="mark-t">
              sarah<span className="mark-dot" aria-hidden="true" />
              <b>samy</b>
            </span>
          </Link>

          <div className="top-actions">
            <Link
              className="pill pill-mustard top-cta"
              href="/#contact"
              onClick={() => setOpen(false)}
            >
              Let’s talk
            </Link>
            <button
              ref={buttonRef}
              type="button"
              className={"pill pill-ghost burger" + (open ? " is-open" : "")}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span className="bars" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        className={"site-menu" + (open ? " is-open" : "")}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
      >
        <div className="wrap site-menu-inner">
          <nav aria-label="Main">
            <ul className="menu-links">
              {links.map(([name, url]) => {
                const meta = navMeta[url] ?? { glyph: "spark", note: "" };
                const active =
                  url !== "/#contact" &&
                  (path === url || path.startsWith(url + "/"));
                return (
                  <li key={url}>
                    <Link
                      href={url}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <span className="menu-word">{name}</span>
                      <span className="menu-glyph" aria-hidden="true">
                        <Glyph name={meta.glyph} spin={meta.spin} />
                      </span>
                      <span className="menu-note">{meta.note}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="menu-meta">
            <div className="mm-card">
              {portrait?.status === "available" && (
                <span className="mm-face" aria-hidden="true">
                  <Image
                    src={portrait.src}
                    alt=""
                    width={64}
                    height={64}
                    sizes="64px"
                  />
                </span>
              )}
              <span className="mm-who">
                <span className="mm-status">
                  <i className="mm-dot" aria-hidden="true" />
                  Senior UI/UX Designer &amp; Design Systems Expert
                </span>
                <span className="mm-where">5+ years · 55+ projects shipped</span>
              </span>
            </div>

            <a className="mm-mail" href={"mailto:" + contact[1]}>
              {contact[1]}
            </a>

            <div className="mm-acts">
              <a
                className="pill pill-line"
                href={contact[2]}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import KonpoRail from "./konpo-rail";
import HeroGreeting from "./hero-greeting";
import { contact, links } from "@/data/content";

const primaryNav = links.filter(([, url]) => url !== "/#contact");

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);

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
      <KonpoRail onMenuToggle={() => setOpen((v) => !v)} menuOpen={open} />

      <header className="mast kp-topbar">
        <div className="kp-top-left">
          <Link
            className="mast-name kp-brand"
            href="/"
            aria-label="Sarah Samy — Home"
            onClick={() => setOpen(false)}
          >
            <span className="mast-word">SARAH</span>
            <span className="mast-dot" aria-hidden="true" />
          </Link>

          <nav className="kp-top-nav" aria-label="Main">
            {primaryNav.map(([name, url]) => {
              const active = path === url || path.startsWith(url + "/");
              return (
                <Link
                  key={url}
                  href={url}
                  aria-current={active ? "page" : undefined}
                  className={active ? "kp-nav-active" : undefined}
                >
                  {name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="kp-top-right">
          <span className="kp-greeting">
            <HeroGreeting />
            <span className="kp-greeting-ex" aria-hidden="true">
              !
            </span>
          </span>

          <Link className="kp-contact-btn" href="/#contact">
            <span>Contact</span>
            <span aria-hidden="true">↗</span>
          </Link>

          <button
            ref={buttonRef}
            type="button"
            className="mast-burger kp-mobile-menu"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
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
          <nav aria-label="Mobile navigation">
            <ul className="menu-links">
              {links.map(([name, url]) => {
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
                      {name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="menu-foot">
            <a href={"mailto:" + contact[1]}>{contact[1]}</a>
            <a href={contact[2]} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

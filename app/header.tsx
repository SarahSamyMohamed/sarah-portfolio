"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { links } from "@/data/content";
export default function Header() {
  const [open, set] = useState(false),
    path = usePathname(),
    button = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <div className="wrap flex justify-between items-center">
        <Link className="logo" href="/" onClick={() => set(false)}>
          Sarah<span>.</span>
        </Link>
        <button
          ref={button}
          aria-controls="menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? "Close −" : "Menu +"}
        </button>
        <nav id="menu" className={open ? "open" : ""} aria-label="Main">
          {links.map(([name, url]) => (
            <Link
              key={url}
              href={url}
              aria-current={
                path === url || path.startsWith(url + "/") ? "page" : undefined
              }
              onClick={() => set(false)}
            >
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

import "./globals.css";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import Header from "./header";
import CopyEmail from "./copy-email";
import FooterDotCanvas from "./footer-dot-canvas";
import { GlyphSprite } from "./glyphs";
import { contact, links } from "@/data/content";
import { media } from "@/data/media";

const display = localFont({
  src: "../node_modules/@fontsource/gloock/files/gloock-latin-400-normal.woff2",
  weight: "400",
  variable: "--gloock",
});

const body = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--geist",
});

const hand = localFont({
  src: "../node_modules/@fontsource/nothing-you-could-do/files/nothing-you-could-do-latin-400-normal.woff2",
  weight: "400",
  variable: "--hand",
});

const barlow = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--barlow",
});

// Only the letters used by the rotating greeting in the home page headline.
const greetingArabic = localFont({
  src: "./fonts/greeting-arabic.woff2",
  weight: "700",
  variable: "--greeting-ar",
  adjustFontFallback: false,
});

const greetingKorean = localFont({
  src: "./fonts/greeting-korean.woff2",
  weight: "700",
  variable: "--greeting-ko",
  adjustFontFallback: false,
});

export const metadata = {
  title: {
    default: "Sarah Samy | Senior Visual Designer",
    template: "%s | Sarah Samy",
  },
  description:
    "Sarah Samy Mohamed’s UI/UX portfolio. Explore mobile and website case studies, visual design and reusable design systems.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const portrait = media["sarah/portrait"];
  const navLinks = links.filter(([, url]) => url !== "/#contact");

  return (
    <html
      lang="en"
      id="top"
      className={[display, body, hand, barlow, greetingArabic, greetingKorean]
        .map((font) => font.variable)
        .join(" ")}
    >
      <body>
        <GlyphSprite />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />

        <div className="kp-shell">
          <main id="main" tabIndex={-1}>
            {children}
          </main>

          <footer className="kp-foot" id="contact">
            <div className="kp-foot-band">
              <FooterDotCanvas />
              <div className="kp-foot-top-row">
                <h2 className="kp-foot-title">
                  Let’s Talk<em className="kp-red">.</em>
                </h2>
                <CopyEmail email={contact[1]} className="kp-pill-dark kp-foot-cta" />
              </div>
            </div>

            <div className="kp-foot-note-row">
              <div className="kp-foot-avatar-wrap">
                {portrait?.status === "available" && (
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    width={portrait.width}
                    height={portrait.height}
                    sizes="44px"
                    className="kp-foot-avatar"
                  />
                )}
              </div>
              <p>
                Always up for a thoughtful conversation on product design or
                design systems —{" "}
                <a href={"mailto:" + contact[1]}>{contact[1]}</a>.
              </p>
            </div>

            <div className="kp-foot-grid" aria-label="Footer links">
              <a
                href={contact[2]}
                target="_blank"
                rel="noopener noreferrer"
                className="kp-foot-cell"
              >
                <span className="kp-cell-icon" aria-hidden="true">
                  in
                </span>
                <span className="kp-cell-label">LinkedIn</span>
              </a>

              <a href={"mailto:" + contact[1]} className="kp-foot-cell">
                <span className="kp-cell-icon" aria-hidden="true">
                  @
                </span>
                <span className="kp-cell-label">Email</span>
              </a>

              {navLinks.map(([name, url], i) => (
                <Link key={url} href={url} className="kp-foot-cell">
                  <span className="kp-cell-icon" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="kp-cell-label">{name}</span>
                </Link>
              ))}

              <a href="#top" className="kp-foot-cell">
                <span className="kp-cell-icon" aria-hidden="true">
                  ↑
                </span>
                <span className="kp-cell-label">Back to top</span>
              </a>
            </div>

            <div className="kp-foot-bottom">
              <span>© 2026 Sarah Samy Mohamed</span>
              <span>Senior Visual Designer &amp; Design Systems Expert</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

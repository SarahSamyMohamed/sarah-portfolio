import "./globals.css";
import localFont from "next/font/local";
import Link from "next/link";
import Header from "./header";
import CopyEmail from "./copy-email";
import { GlyphSprite } from "./glyphs";
import { CutEdge } from "./proof-marks";
import { contact, links } from "@/data/content";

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
  return (
    <html
      lang="en"
      id="top"
      className={[display, body, hand, greetingArabic, greetingKorean]
        .map((font) => font.variable)
        .join(" ")}
    >
      <body>
        <GlyphSprite />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>

        <footer className="band foot-band" id="contact">
          <CutEdge fill="#eab855" />
          <div className="foot-body">
            <div className="wrap contact">
              <h2>
                <span>Let’s build</span>
                <span>something clear.</span>
              </h2>
              <p className="contact-sub">
                Let’s connect and build meaningful experiences and scalable
                design systems.
              </p>

              <div className="reach">
                <a
                  className="mail"
                  href={"mailto:" + contact[1]}
                  aria-label={"Email " + contact[1]}
                >
                  {contact[1]}
                </a>
                <CopyEmail email={contact[1]} />
              </div>

              <div className="contact-links">
                <a
                  href={contact[2]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
                {links
                  .filter(([, url]) => url !== "/#contact")
                  .map(([name, url]) => (
                    <Link key={url} href={url}>
                      {name}
                    </Link>
                  ))}
                <a href="#top" className="totop">
                  Back to top <span aria-hidden="true">↑</span>
                </a>
              </div>

              <p className="colophon">
                Sarah Samy Mohamed · Senior Visual Designer &amp; Design Systems
                Expert. Case study metrics and outcomes are self-reported from
                shipped work.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

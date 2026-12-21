import "./globals.css";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import Header from "./header";
import Glyph, { GlyphSprite } from "./glyphs";
import { contact, links } from "@/data/content";
import { media } from "@/data/media";

const display = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2",
      weight: "600",
    },
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2",
      weight: "700",
    },
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2",
      weight: "800",
    },
  ],
  variable: "--barlow",
});

const body = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--geist",
});

export const metadata = {
  title: {
    default: "Sarah Samy | Senior Visual Designer",
    template: "%s | Sarah Samy",
  },
  description:
    "Sarah Samy Mohamed’s UI/UX portfolio. Explore mobile and website case studies, visual design and reusable design systems.",
};

const openTo = [
  "Senior UI/UX roles",
  "Design systems",
  "Product collaboration",
  "Visual direction",
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const portrait = media["sarah/portrait"];
  const [mailLocal, mailDomain] = contact[1].split("@");
  const [mailName, mailTld] = mailDomain.split(".");

  return (
    <html lang="en" className={display.variable + " " + body.variable}>
      <body>
        <GlyphSprite />
        <div className="rails" aria-hidden="true" />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer id="contact" className="inq">
          <div className="wrap inq-inner">
            <div className="inq-top">
              <div className="inq-avatar-wrap" aria-hidden="true">
                {portrait?.status === "available" && (
                  <Image
                    src={portrait.src}
                    alt=""
                    width={144}
                    height={144}
                    sizes="144px"
                    className="inq-avatar"
                  />
                )}
                <span className="inq-hi">
                  <span>Hi there!</span>
                  <Glyph name="spark" className="inq-hi-gl" />
                </span>
              </div>

              <div>
                <span className="inq-kicker">
                  <i className="mm-dot" aria-hidden="true" />
                  Contact
                </span>
                <h2 className="inq-h">let’s talk</h2>
                <p className="inq-sub">
                  Let’s connect and build meaningful experiences and scalable
                  design systems.
                </p>
              </div>
            </div>

            <a
              className="big-mail"
              href={"mailto:" + contact[1]}
              aria-label={"Email " + contact[1]}
            >
              <span className="bm-line">
                {mailLocal}
                <span className="bm-at">@</span>
              </span>
              <span className="bm-line">
                {mailName}
                <span className="bm-dot">.</span>
                <span className="bm-tld">{mailTld}</span>
              </span>
            </a>

            <div className="inq-row2">
              <div className="open-block">
                <p className="open-h">I’m open to</p>
                <div className="open-pills">
                  {openTo.map((item) => (
                    <span key={item} className="pill pill-line">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="inq-socials">
                <a
                  className="pill pill-mustard"
                  href={"mailto:" + contact[1]}
                >
                  Send email <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="pill pill-ghost"
                  href={contact[2]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="inq-foot">
              <Link className="mark-foot" href="/">
                sarah<span className="mark-dot" aria-hidden="true" />
                <b>samy</b>
              </Link>
              <nav aria-label="Footer">
                {links.map(([name, url]) => (
                  <Link key={url} href={url}>
                    {name}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

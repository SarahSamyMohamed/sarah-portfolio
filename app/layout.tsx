import "./globals.css";
import Heading from "./heading";
import localFont from "next/font/local";
import Link from "next/link";
import Header from "./header";
import { contact, links } from "@/data/content";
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
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable + " " + body.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer id="contact" className="wrap blockspace">
          <span className="tag">Contact</span>
          <Heading>{contact[0]}</Heading>
          <div className="footer-cta-row">
            <a
              className="hero-btn hero-btn-primary"
              href={"mailto:" + contact[1]}
            >
              {contact[1]} <span aria-hidden="true">↗</span>
            </a>
            <a
              className="hero-btn hero-btn-secondary"
              href={contact[2]}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="big-footer-frame" aria-hidden="true">
            <span className="big-footer-label">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path
                  d="M5 1 9 5 5 9 1 5Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
              Sarah Samy Mohamed
            </span>
            <p className="big-footer-name">
              <i className="sel-c sel-c-tl" />
              <i className="sel-c sel-c-tr" />
              <i className="sel-c sel-c-bl" />
              <i className="sel-c sel-c-br" />
              Sarah Samy
            </p>
          </div>
          <nav aria-label="Footer">
            <Link href="/">Sarah.</Link>
            {links.map(([name, url]) => (
              <Link key={url} href={url}>
                {name}
              </Link>
            ))}
          </nav>
        </footer>
      </body>
    </html>
  );
}

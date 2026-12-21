import "./globals.css";
import Heading from "./heading";
import localFont from "next/font/local";
import Link from "next/link";
import Header from "./header";
import AmbientField from "./ambient-field";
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
        <AmbientField />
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
          <div className="flex flex-wrap gap-6">
            <a href={"mailto:" + contact[1]}>{contact[1]} ↗</a>
            <a href={contact[2]} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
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

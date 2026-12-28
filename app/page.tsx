import Image from "next/image";
import Link from "next/link";
import HeroGreeting from "./hero-greeting";
import HomeMotion from "./home-motion";
import TallyProof from "./tally-proof";
import PathTimeline from "./path-timeline";
import DesignShowcaseGrid from "./proof-showcase";
import { CutEdge, HandRing } from "./proof-marks";
import { projects } from "@/data/projects";
import { about } from "@/data/content";
import { media } from "@/data/media";

const skills = [
  "Figma",
  "Design systems",
  "RTL / LTR",
  "Breakpoint tokens",
  "Language tokens",
  "Theme tokens",
  "UX & visual audit",
  "User research",
  "Information architecture",
  "AI wireframing",
  "Prototyping",
  "Developer handoff",
  "Design QA",
  "ClickUp",
  "Jira",
];

const workCards = [
  {
    tone: "c-panel",
    num: "01",
    title: "Design systems",
    body: "RTL/LTR layouts, 4 input types, 8 field states, responsive breakpoint, language, and theme tokens.",
    href: "/expertise#design-systems",
  },
  {
    tone: "c-mustard",
    num: "02",
    title: "Design process",
    body: "A flexible 19-step workflow from UX audit and discovery through tokenized scaling, handoff, and launch QA.",
    href: "/expertise#process",
  },
  {
    tone: "c-red",
    num: "03",
    title: "Teamwork & mentoring",
    body: "10+ designers mentored through concept reviews, editorial visual direction, and brand alignment.",
    href: "/expertise#mentoring",
  },
  {
    tone: "c-paper",
    num: "04",
    title: "Workflow ownership",
    body: "Figma organization, seat cost optimization, XD-to-Figma migration, and QC reporting across teams.",
    href: "/expertise#workflow",
  },
];

export default function Home() {
  const portrait = media["sarah/portrait"];
  const [mm, tkh, safe, baheya] = projects.slice(0, 4);
  const designProjects = projects.slice(4);

  const mmOutcome = media["madinet-masr-community/outcome"];
  const mmAfter = media["madinet-masr-community/after-01"];
  const tkhOutcome = media["the-knowledge-hub/outcome"];
  const tkhBefore = media["the-knowledge-hub/before"];
  const safeOutcome = media["safe-investments/outcome"];
  const safeDash = media["safe-investments/dashboard"];
  const baheyaOutcome = media["baheya/outcome"];

  return (
    <>
      <HomeMotion />

      {/* ---------- Hero: Offset editorial proof headline + portrait + tally ---------- */}
      <section className="wrap proof-hero" aria-labelledby="hero-h">
        <h1 id="hero-h" className="proof-h1">
          <span>
            <HeroGreeting />, I turn <em className="accent-red">messy</em>
          </span>
          <span>products into</span>
          <span>
            <em className="accent-mustard">clear</em> systems
          </span>
          <span>
            that scale<em className="accent-red">.</em>
          </span>
        </h1>

        {portrait?.status === "available" && (
          <Image
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.width}
            height={portrait.height}
            priority
            sizes="(max-width:900px) 74vw, 430px"
            className="me"
          />
        )}

        <p className="hero-intro">{about}</p>

        <div className="hero-intro vd">
          <span className="life-note">at a glance</span>
          <p>
            Senior UI/UX Designer &amp; Design Systems Expert
            <i aria-hidden="true">·</i> 5+ years
            <i aria-hidden="true">·</i> 55+ projects shipped
            <i aria-hidden="true">·</i> 10+ industries
            <i aria-hidden="true">·</i> 10+ designers mentored
          </p>
        </div>

        <TallyProof />
      </section>

      {/* ---------- Case Studies Overview ---------- */}
      <section className="wrap workhead" id="work" aria-labelledby="workh">
        <h2 id="workh">Things I made, and what they moved</h2>
        <p className="cs-lead">
          Four deep UI/UX case studies from the first problem to the outcome —
          plus nine visual design showcases across mobile and web.
        </p>

        <div className="case-strip">
          {[mm, tkh, safe, baheya].map((p, idx) => {
            const cover = media[p.slug + "/cover"];
            return (
              <Link
                key={p.slug}
                href={"/work/" + p.slug}
                className={"cstrip-card cstrip-" + idx}
              >
                <div className="cstrip-cv">
                  {cover?.status === "available" && (
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      width={cover.width}
                      height={cover.height}
                      sizes="(max-width:900px) 92vw, 24vw"
                    />
                  )}
                </div>
                <div className="cstrip-ct">
                  <p className="cstrip-tg">
                    {p.mobile ? "Mobile app" : "Website"} · Case study 0
                    {idx + 1}
                  </p>
                  <h3>{p.name}</h3>
                  <p className="cstrip-pr">{p.premise}</p>
                  <span className="go2">
                    Read the case <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ---------- Band 1 (Mustard cut-paper): Madinet Masr Community ---------- */}
      <article className="band mustard-band" aria-labelledby="cs-mm-h">
        <CutEdge fill="#eab855" />
        <div className="band-fill band-mustard">
          <div className="wrap p-mm">
            <div className="p-mm-head">
              <p className="p-tag">Case study 01 · Mobile app</p>
              <h2 className="lead" id="cs-mm-h">
                {mm.name}
              </h2>
            </div>

            <div className="p-mm-num">
              <span className="big">5K+</span>
              <small>Google Play downloads across the community app</small>
            </div>

            <div className="p-mm-shots">
              {mmOutcome?.status === "available" && (
                <Image
                  src={mmOutcome.src}
                  alt={mmOutcome.alt}
                  width={mmOutcome.width}
                  height={mmOutcome.height}
                  sizes="(max-width:900px) 92vw, 68vw"
                  className="mm-main"
                />
              )}
              {mmAfter?.status === "available" && (
                <Image
                  src={mmAfter.src}
                  alt={mmAfter.alt}
                  width={mmAfter.width}
                  height={mmAfter.height}
                  sizes="(max-width:900px) 44vw, 28vw"
                  className="mm-float"
                />
              )}
            </div>

            <div className="p-mm-copy">
              <p>{mm.description}</p>
              <p>{mm.story[1][1]}</p>
              <p className="go">
                <Link href={"/work/" + mm.slug}>
                  Read the Madinet Masr case study →
                </Link>
              </p>
            </div>

            <div className="p-mm-steps">
              <ul className="step-stagger" aria-label="Service journey shift">
                <li>
                  <span className="step-b">01. Prepare</span>
                  <em>clear expectations upfront</em>
                </li>
                <li>
                  <span className="step-b">02. Request</span>
                  <em>structured step-by-step details</em>
                </li>
                <li>
                  <span className="step-b">03. Review</span>
                  <em>know when payment happens</em>
                </li>
                <li>
                  <span className="step-b">04. Pay</span>
                  <em>clarity across the whole journey</em>
                </li>
              </ul>
              <p className="hand mm-note">“know exactly what happens next”</p>
            </div>
          </div>
        </div>
        <CutEdge fill="#eab855" flip />
      </article>

      {/* ---------- Spread 2 (Dark canvas): The Knowledge Hub Universities ---------- */}
      <article className="wrap p-tkh" aria-labelledby="cs-tkh-h">
        <div className="p-tkh-num">
          <span className="numwrap">
            <span className="big">3 yrs</span>
            <HandRing />
          </span>
          <p className="p-tkh-sub">
            of negotiations before the proof of concept was rated the strongest
            submission and secured the contract
          </p>
        </div>

        <div className="p-tkh-text">
          <p className="p-tag">Case study 02 · Multi-brand website</p>
          <h2 className="lead" id="cs-tkh-h">
            {tkh.name}
          </h2>
          <p>{tkh.description}</p>
          <p>{tkh.story[3][1]}</p>
          <p className="go">
            <Link href={"/work/" + tkh.slug}>Read the TKH case study →</Link>
          </p>
        </div>

        <div className="p-tkh-stack">
          {tkhOutcome?.status === "available" && (
            <Image
              src={tkhOutcome.src}
              alt={tkhOutcome.alt}
              width={tkhOutcome.width}
              height={tkhOutcome.height}
              sizes="(max-width:900px) 92vw, 60vw"
              className="tkh-main"
            />
          )}
          {tkhBefore?.status === "available" && (
            <figure className="tkh-before">
              <Image
                src={tkhBefore.src}
                alt={tkhBefore.alt}
                width={tkhBefore.width}
                height={tkhBefore.height}
                sizes="(max-width:900px) 68vw, 34vw"
              />
              <figcaption className="hand">before: color chaos</figcaption>
            </figure>
          )}
        </div>
      </article>

      {/* ---------- Band (Dark gray cut-paper): SAFE Real Estate Investment App ---------- */}
      <article className="band paper-band" aria-labelledby="cs-safe-h">
        <CutEdge fill="#161616" />
        <div className="band-fill band-paper">
          <div className="wrap p-safe">
            <div className="p-safe-head">
              <p className="p-tag">Case study 03 · Fintech mobile app</p>
              <h2 className="lead" id="cs-safe-h">
                {safe.name}
              </h2>
            </div>

            <div className="p-safe-shots">
              {safeOutcome?.status === "available" && (
                <Image
                  src={safeOutcome.src}
                  alt={safeOutcome.alt}
                  width={safeOutcome.width}
                  height={safeOutcome.height}
                  sizes="(max-width:900px) 92vw, 68vw"
                  className="safe-main"
                />
              )}
              {safeDash?.status === "available" && (
                <Image
                  src={safeDash.src}
                  alt={safeDash.alt}
                  width={safeDash.width}
                  height={safeDash.height}
                  sizes="(max-width:900px) 44vw, 28vw"
                  className="safe-float"
                />
              )}
            </div>

            <div className="p-safe-copy">
              <p>{safe.description}</p>
              <p className="go">
                <Link href={"/work/" + safe.slug}>
                  Read the SAFE case study →
                </Link>
              </p>
            </div>

            <div className="p-safe-quote">
              <p className="said">
                Pair ownership percentages with{" "}
                <strong>monetary values</strong> so investors never have to do
                mental math.
              </p>
              <p className="hand safe-note">
                paid value + current value + stake, together
              </p>
            </div>
          </div>
        </div>
        <CutEdge fill="#161616" flip />
      </article>

      {/* ---------- Band 2 (Red cut-paper): Baheya ---------- */}
      <article className="band red-band" aria-labelledby="cs-bah-h">
        <CutEdge fill="#d92f1e" />
        <div className="band-fill band-red">
          <div className="wrap p-bah">
            <div className="p-bah-text">
              <p className="p-tag">Case study 04 · Nonprofit landing page</p>
              <h2 className="lead" id="cs-bah-h">
                {baheya.name}
              </h2>
              <p>{baheya.description}</p>
              <p>{baheya.story[1][1]}</p>
              <div className="p-bah-actions">
                <Link className="go-light" href={"/work/" + baheya.slug}>
                  Read the Baheya case study →
                </Link>
                <Link
                  className="go-proto"
                  href={"/work/" + baheya.slug + "#Prototype"}
                >
                  Open interactive prototype →
                </Link>
              </div>
            </div>

            <div className="p-bah-shot">
              {baheyaOutcome?.status === "available" && (
                <Image
                  src={baheyaOutcome.src}
                  alt={baheyaOutcome.alt}
                  width={baheyaOutcome.width}
                  height={baheyaOutcome.height}
                  sizes="(max-width:900px) 92vw, 52vw"
                />
              )}
              <p className="hand bah-note">
                includes live Figma prototype in a full-width frame
              </p>
            </div>
          </div>
        </div>
        <CutEdge fill="#d92f1e" flip />
      </article>

      {/* ---------- 9 Visual Design Projects (Filterable Grid) ---------- */}
      <section className="wrap archive-sec" aria-labelledby="archive-h">
        <DesignShowcaseGrid items={designProjects} />
      </section>

      {/* ---------- How I Work (4 rotated proof cards) ---------- */}
      <section className="wrap how" id="how" aria-labelledby="how-h">
        <h2 id="how-h">How I work</h2>
        <div className="how-side">
          <p>
            Reusable design systems and tokens cut development time by{" "}
            <strong>50%+</strong> and initial project setup time by{" "}
            <strong>~80%</strong> across mobile and web products.
          </p>
          <p>
            From Figma organization and RTL/LTR token architecture to developer
            handoff and design QA, I build structure teams can trust.
          </p>
        </div>

        <ul className="how-cards">
          {workCards.map((c) => (
            <li key={c.num} className={c.tone}>
              <Link href={c.href}>
                <span className="hc-num">{c.num}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <span className="hc-more">Explore →</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="how-tools">
          Design systems, RTL/LTR localization, breakpoint &amp; theme tokens,
          UX audits, user research, AI wireframing, prototyping, developer
          handoff, and design QA in Figma, ClickUp, Jira, and Google Sheets.
        </p>
      </section>

      {/* ---------- Interactive Career Path Timeline ---------- */}
      <section className="wrap path" id="path" aria-labelledby="path-h">
        <h2 id="path-h">Path</h2>
        <p className="path-hint">
          Move across the timeline to inspect dates from 2020 to 2026, or open
          any role for details.
        </p>
        <PathTimeline />
      </section>

      {/* ---------- Crossing Skills Ticker Ribbons ---------- */}
      <section
        className="skills-sec"
        aria-label={"Tools and focus areas: " + skills.join(", ")}
      >
        <div className="wrap skills-head">
          <h2>Core toolkit</h2>
          <p className="hand skills-note">built for real handoffs</p>
        </div>
        <div className="ribbon-stage">
          <div className="ribbon ribbon-back" aria-hidden="true">
            <div className="ribbon-track ribbon-rev">
              {[...skills, ...skills].map((s, i) => (
                <span key={"b-" + s + "-" + i} className="ribbon-item">
                  <span className={i % 2 === 1 ? "rw-serif" : "rw-sans"}>
                    {s}
                  </span>
                  <span className="rw-dot" aria-hidden="true" />
                </span>
              ))}
            </div>
          </div>

          <div className="ribbon ribbon-front">
            <div className="ribbon-track">
              {[...skills, ...skills].map((s, i) => (
                <span
                  key={"f-" + s + "-" + i}
                  className="ribbon-item"
                  aria-hidden={i >= skills.length || undefined}
                >
                  <span className={i % 2 === 1 ? "rw-serif" : "rw-sans"}>
                    {s}
                  </span>
                  <span className="rw-dot" aria-hidden="true" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
